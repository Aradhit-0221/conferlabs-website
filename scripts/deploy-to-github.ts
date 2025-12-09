import { getUncachableGitHubClient } from '../server/github';
import * as fs from 'fs';
import * as path from 'path';

const owner = 'simpleekare';
const repo = 'newtemplate';
const branch = 'main';

async function getAllFiles(dir: string, baseDir: string = dir): Promise<string[]> {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    const relativePath = path.relative(baseDir, fullPath);
    
    // Skip ignored directories and files
    if (shouldIgnore(relativePath)) continue;

    if (entry.isDirectory()) {
      files.push(...await getAllFiles(fullPath, baseDir));
    } else {
      files.push(relativePath);
    }
  }

  return files;
}

function shouldIgnore(filePath: string): boolean {
  const ignorePatterns = [
    'node_modules',
    '.git',
    'dist',
    'build',
    '.env',
    '.replit',
    'replit.nix',
    '/tmp',
    '.DS_Store',
    '*.log',
    'server/public',
    'scripts/deploy-to-github.ts',
    'scripts/push-to-repo.ts',
    'scripts/push-to-github.ts',
    'server/github.ts',
    'server/git-setup.ts'
  ];

  return ignorePatterns.some(pattern => {
    if (pattern.includes('*')) {
      const regex = new RegExp(pattern.replace('*', '.*'));
      return regex.test(filePath);
    }
    return filePath.includes(pattern);
  });
}

async function uploadFile(octokit: any, filePath: string) {
  const content = fs.readFileSync(filePath);
  const base64Content = content.toString('base64');

  try {
    // Try to get existing file to get its SHA
    let sha: string | undefined;
    try {
      const { data } = await octokit.rest.repos.getContent({
        owner,
        repo,
        path: filePath,
        ref: branch
      });
      if ('sha' in data) {
        sha = data.sha;
      }
    } catch (error: any) {
      if (error.status !== 404) throw error;
    }

    // Create or update file
    await octokit.rest.repos.createOrUpdateFileContents({
      owner,
      repo,
      path: filePath,
      message: sha ? `Update ${filePath}` : `Add ${filePath}`,
      content: base64Content,
      branch,
      ...(sha && { sha })
    });

    console.log(`✅ ${filePath}`);
  } catch (error: any) {
    console.error(`❌ ${filePath}: ${error.message}`);
  }
}

async function main() {
  try {
    console.log(`Deploying ConferLabs website to ${owner}/${repo}...\n`);

    const octokit = await getUncachableGitHubClient();

    // Verify repository access
    console.log('Step 1: Verifying repository access...');
    try {
      const { data } = await octokit.rest.repos.get({ owner, repo });
      console.log(`✅ Repository found: ${data.full_name}\n`);
    } catch (error: any) {
      if (error.status === 404) {
        console.error(`❌ Repository ${owner}/${repo} not found or you don't have access.`);
        console.error('Please ensure:');
        console.error('1. The repository exists');
        console.error('2. You have write access to it');
        console.error('3. Your GitHub token has the correct permissions');
        process.exit(1);
      }
      throw error;
    }

    // Get all files to upload
    console.log('Step 2: Scanning files...');
    const files = await getAllFiles(process.cwd());
    console.log(`Found ${files.length} files to upload\n`);

    // Upload files one by one
    console.log('Step 3: Uploading files to GitHub...');
    let uploaded = 0;
    let failed = 0;

    for (const file of files) {
      try {
        await uploadFile(octokit, file);
        uploaded++;
      } catch (error) {
        failed++;
      }
      
      // Rate limit protection
      if (uploaded % 10 === 0) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }

    console.log(`\n📊 Summary:`);
    console.log(`✅ Uploaded: ${uploaded} files`);
    if (failed > 0) {
      console.log(`❌ Failed: ${failed} files`);
    }
    console.log(`\n🎉 Deployment complete!`);
    console.log(`View your repository: https://github.com/${owner}/${repo}`);

  } catch (error: any) {
    console.error('\n❌ Deployment failed:', error.message || error);
    process.exit(1);
  }
}

main();
