import { getUncachableGitHubClient } from '../server/github';
import { execSync } from 'child_process';

async function main() {
  try {
    console.log('Pushing code to simpleekare/newtemplate...\n');

    const owner = 'simpleekare';
    const repo = 'newtemplate';
    const repoUrl = `https://github.com/${owner}/${repo}.git`;

    console.log('Step 1: Verifying GitHub access...');
    const octokit = await getUncachableGitHubClient();
    
    try {
      const { data } = await octokit.rest.repos.get({ owner, repo });
      console.log(`✅ Repository found: ${data.full_name}`);
    } catch (error: any) {
      if (error.status === 404) {
        console.error(`❌ Repository ${owner}/${repo} not found or you don't have access.`);
        process.exit(1);
      }
      throw error;
    }

    console.log('\nStep 2: Configuring git remote...');
    try {
      execSync('git remote remove origin 2>/dev/null', { stdio: 'ignore' });
    } catch {
      // Remote doesn't exist, that's fine
    }

    const token = process.env.GITHUB_TOKEN || (await octokit.auth() as any).token;
    const authenticatedUrl = `https://x-access-token:${token}@github.com/${owner}/${repo}.git`;
    
    execSync(`git remote add origin ${authenticatedUrl}`);
    console.log('✅ Remote configured');

    console.log('\nStep 3: Staging files...');
    execSync('git add .', { stdio: 'inherit' });

    console.log('\nStep 4: Creating commit...');
    try {
      execSync('git commit -m "Add ConferLabs LIS marketing website"', { stdio: 'inherit' });
    } catch (error) {
      console.log('No changes to commit or commit failed');
    }

    console.log('\nStep 5: Pushing to GitHub...');
    execSync('git push -u origin main --force', { stdio: 'inherit' });

    console.log(`\n🎉 Success! Code pushed to https://github.com/${owner}/${repo}`);

  } catch (error: any) {
    console.error('\n❌ Error:', error.message || error);
    process.exit(1);
  }
}

main();
