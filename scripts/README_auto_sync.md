Auto-sync (auto-push) helper

This repository includes a simple PowerShell watcher that can automatically `git add`, `git commit`, and `git push` when files change.

File: `scripts/auto-push.ps1`

Usage (PowerShell):
  1. Ensure `git` is installed and the repo has a configured remote (origin).
  2. Open an elevated or normal PowerShell in the project root (where `.git` resides).
  3. Run the script:
     .\scripts\auto-push.ps1 -Path . -Remote origin -Branch main

Notes & warnings:
- This will automatically commit ALL unstaged changes with a simple timestamp message and push to the specified branch.
- Use with caution — automatic commits may include temporary or sensitive files. Consider adding entries to `.gitignore` before enabling.
- Excludes by default: `.git`, `node_modules`, `build`, `dist`, `frontend/node_modules`. Adjust the `-Exclude` parameter if needed.
- To stop the watcher, press Enter in the PowerShell window running the script.

Alternative (recommended best practice):
- Manually review and commit changes with meaningful messages, then push. This watcher is provided for convenience/testing only.

If you want I can also:
- Add a `.gitignore` template (if not present)
- Add a small PowerShell wrapper to start the watcher as a background job
