import { execSync } from 'child_process';
import { getCurrentUser } from './github';

export async function initializeGitRepository() {
  try {
    execSync('git rev-parse --git-dir', { stdio: 'ignore' });
    console.log('Git repository already initialized');
  } catch {
    console.log('Initializing git repository...');
    execSync('git init');
    execSync('git branch -M main');
  }
}

export async function configureGitUser() {
  try {
    const user = await getCurrentUser();
    execSync(`git config user.name "${user.name || user.login}"`);
    execSync(`git config user.email "${user.email || `${user.login}@users.noreply.github.com`}"`);
    console.log(`Git configured for user: ${user.name || user.login}`);
  } catch (error) {
    console.error('Error configuring git user:', error);
    throw error;
  }
}

export async function createGitIgnore() {
  const gitignoreContent = `# Dependencies
node_modules/
package-lock.json

# Build outputs
dist/
build/

# Environment variables
.env
.env.local
.env.*.local

# Logs
*.log
logs/
/tmp/

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Replit
.replit
replit.nix
`;

  execSync(`echo "${gitignoreContent}" > .gitignore`);
  console.log('.gitignore created');
}

export function addAndCommitFiles(message: string) {
  execSync('git add .');
  execSync(`git commit -m "${message}"`, { stdio: 'inherit' });
  console.log(`Committed with message: ${message}`);
}

export async function addRemoteAndPush(repoUrl: string) {
  try {
    execSync('git remote remove origin', { stdio: 'ignore' });
  } catch {
    // Remote doesn't exist, that's fine
  }
  
  execSync(`git remote add origin ${repoUrl}`);
  execSync('git push -u origin main', { stdio: 'inherit' });
  console.log('Code pushed to GitHub successfully!');
}
