# ProjectSchoolWebApp

A web application for SMP Muhammadiyah 1 Kebumen, built with **React** (Frontend) and **Express** (Backend).

## Automatic deployment to Vercel (GitHub Actions)

This project can be auto-deployed to Vercel on pushes to `main`.

What I added:
- A GitHub Actions workflow at `.github/workflows/deploy-vercel.yml` that builds the frontend and runs `npx vercel --prod`.

Required setup steps (one-time):
1. Push this repository to GitHub and ensure `main` is the branch you want to deploy from.
2. In your Vercel dashboard, create a Personal Token (`VERCEL_TOKEN`) or use the project-specific integration.
3. In the GitHub repository, go to Settings → Secrets → Actions and add `VERCEL_TOKEN` with the value from Vercel.
4. Optionally set `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` as secrets if you want to target a specific project/org explicitly.
5. After adding the secret, push to `main` — the workflow will run and attempt to deploy the site to Vercel.

Notes and limitations:
- I cannot push your repository to GitHub or set secrets for you from here. You must add the repo to GitHub and add the `VERCEL_TOKEN` secret.
- If your Vercel project is linked to the Git provider (recommended), Vercel's native Git integration is an alternative and may be simpler.
- If you prefer, I can also create a `deploy` npm script that runs `vercel --prod` locally or on CI; tell me if you want that.
 - I added a local `deploy` script in `frontend/package.json` so you can deploy immediately from your machine.

Quick local deploy (run from repo root):

```bash
cd frontend
npx vercel login          # one-time, if not already logged in
npm run deploy            # uses Vercel CLI to deploy to production
```

Or run the auto-deploy watcher (local):

```bash
npm run auto-deploy       # from repo root; watches frontend files and runs vercel on change
```

Remember: these local commands require you to be authenticated with Vercel (or set `VERCEL_TOKEN`).

Automate GitHub repo creation & secrets (optional)

I added a helper script at `scripts/setup-github.ps1` to create a GitHub repository, push the current code, and set the `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` secrets using the GitHub CLI (`gh`).

Prerequisites:
- `git` installed and configured
- `gh` (GitHub CLI) installed and authenticated (`gh auth login`)

Example usage (PowerShell):

```powershell
cd D:\KEROD\PKL\ProjectSchoolWebApp
.\scripts\setup-github.ps1 -RepoSlug "youruser/yourrepo" -Visibility public -VercelToken "<your-token>"
```

Notes:
- The script will `git init` and create an initial commit if no `.git` exists.
- The script requires you to be authenticated with `gh` and will push the `main` branch.
- If you prefer not to store the token on the command line, omit `-VercelToken` and add the secret manually in GitHub.
# School Web App

A web application for SMP Muhammadiyah 1 Kebumen, built with **React** (Frontend) and **Express** (Backend).

## 📋 Prerequisites

- **Node.js** (v14 or higher recommended)
- **npm** (comes with Node.js)
- **Git**

## 🚀 Installation Guide

1.  **Clone the repository** (if you haven't already):
    ```bash
    git clone <your-repo-url>
    cd SchoolWebApp
    ```

2.  **Install Dependencies**:
    We have a helper script to install dependencies for the *Root*, *Backend*, and *Frontend* all at once.
    Run this command from the root directory:
    ```bash
    npm run install:all
    ```
    *(Alternatively, you can manually `npm install` in the root, `backend`, and `frontend` folders separately)*

## 🛠️ How to Run (Development)

To verify functionality or develop features, you don't need to build manually.  We have set up a unified development command.

1.  **Start the Project**:
    Run this command from the root directory (`SchoolWebApp/`):
    ```bash
    npm run dev
    ```

2.  **Access the App**:
    This command starts two servers simultaneously:

    | Server | Port | Description |
    | :--- | :--- | :--- |
    | **Frontend** | **[http://localhost:3000](http://localhost:3000)** | **<-- OPEN THIS IN BROWSER**. This is the React Development Server. It supports live reloading (HMR). |
    | Backend | [http://localhost:3001](http://localhost:3001) | API Server. The frontend proxies requests to this port. You usually don't need to open this directly. |

    > **Note:** If you see the app on port 3000, you are good to go! Any changes you make to the code (frontend or backend) will automatically restart/refresh the app.

## 📁 Project Structure

- **root/**: Contains scripts to orchestrate frontend and backend.
- **frontend/**: React application (Create React App).
  - Uses **Tailwind CSS** for styling.
  - Runs on port 3000.
- **backend/**: Express.js application.
  - Runs on port 3001.
  - Serves API and static files (in production).

## 📦 Building for Production

If you are ready to deploy, you can build the frontend:

```bash
cd frontend
npm run build
```

The backend is configured to serve these built files from `frontend/build`.
