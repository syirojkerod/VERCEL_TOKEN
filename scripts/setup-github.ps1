<#
Usage:
  .\setup-github.ps1 -RepoSlug "youruser/yourrepo" -Visibility public -VercelToken "..." -VercelOrg "org-id" -VercelProject "proj-id"

This script requires `git` and `gh` (GitHub CLI) installed and authenticated.
It will:
- initialize Git if needed
- create a GitHub repo (using `gh`) and push the current branch as `main`
- add GitHub Actions secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` if provided
#>

param(
  [Parameter(Mandatory=$true)] [string]$RepoSlug,
  [ValidateSet('public','private')] [string]$Visibility = 'public',
  [string]$VercelToken = '',
  [string]$VercelOrg = '',
  [string]$VercelProject = ''
)

function CheckCommand($name) {
  if (-not (Get-Command $name -ErrorAction SilentlyContinue)) {
    Write-Error "$name is not installed or not in PATH. Install it and authenticate before running this script."
    exit 1
  }
}

CheckCommand git
CheckCommand gh

$cwd = Get-Location

if (-not (Test-Path (Join-Path $cwd '.git'))) {
  Write-Host "Initializing git repository..."
  git init
  git add .
  git commit -m "Initial commit"
}

Write-Host "Creating GitHub repository $RepoSlug (visibility: $Visibility)..."
# gh repo create accepts full repo name or will prompt; use --source to push
gh repo create $RepoSlug --$Visibility --source=. --remote=origin --push --disable-wiki

if ($LASTEXITCODE -ne 0) {
  Write-Error "gh repo create failed. Check your gh authentication and repository name."
  exit 1
}

if ($VercelToken) {
  Write-Host "Setting GitHub Actions secret VERCEL_TOKEN..."
  gh secret set VERCEL_TOKEN --body $VercelToken
}
if ($VercelOrg) {
  Write-Host "Setting GitHub Actions secret VERCEL_ORG_ID..."
  gh secret set VERCEL_ORG_ID --body $VercelOrg
}
if ($VercelProject) {
  Write-Host "Setting GitHub Actions secret VERCEL_PROJECT_ID..."
  gh secret set VERCEL_PROJECT_ID --body $VercelProject
}

Write-Host "Repository created and pushed. Workflow will run on push to main (if configured)."
Write-Host "Check Actions tab on GitHub and Vercel dashboard for deployment status."
