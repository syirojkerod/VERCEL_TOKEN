<#
Auto-push watcher script (PowerShell)
- Watches a directory recursively for file changes (creates/renames/changes/deletes)
- Debounces events (waits quiet period) before staging, committing and pushing
- Excludes common heavy folders (.git, node_modules, build)

Usage:
  Open PowerShell in repository root and run:
    .\scripts\auto-push.ps1 -Path . -Remote origin -Branch main

Requirements:
- Git must be installed and available in PATH
- Remote `origin` must be configured and you must have push access
- Use with caution: this will automatically commit and push ALL changes
#>

param(
    [string]$Path = ".",
    [string]$Remote = "origin",
    [string]$Branch = "main",
    [int]$QuietMilliseconds = 3000,
    [string[]]$Exclude = @('.git','node_modules','build','dist','frontend/node_modules')
)

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Error "git is not found in PATH. Install Git and re-run the script."
    exit 1
}

$fullPath = (Resolve-Path $Path).ProviderPath
Write-Host "Watching path: $fullPath" -ForegroundColor Green
Write-Host "Excluding patterns: $($Exclude -join ', ')" -ForegroundColor Yellow
Write-Host "Push remote: $Remote  branch: $Branch" -ForegroundColor Cyan

$timer = New-Object System.Timers.Timer
$timer.Interval = $QuietMilliseconds
$timer.AutoReset = $false
$script:pending = $false

function Should-IgnorePath($p) {
    foreach ($ex in $Exclude) {
        if ($p -like "*${ex}*") { return $true }
    }
    return $false
}

$fsw = New-Object System.IO.FileSystemWatcher $fullPath -Property @{ IncludeSubdirectories = $true; NotifyFilter = [IO.NotifyFilters]'FileName, DirectoryName, LastWrite' }

Register-ObjectEvent $fsw Created -SourceIdentifier FileCreated -Action {
    $p = $Event.SourceEventArgs.FullPath
    if (Should-IgnorePath $p) { return }
    $script:pending = $true
    $timer.Stop() | Out-Null
    $timer.Start() | Out-Null
}
Register-ObjectEvent $fsw Changed -SourceIdentifier FileChanged -Action {
    $p = $Event.SourceEventArgs.FullPath
    if (Should-IgnorePath $p) { return }
    $script:pending = $true
    $timer.Stop() | Out-Null
    $timer.Start() | Out-Null
}
Register-ObjectEvent $fsw Deleted -SourceIdentifier FileDeleted -Action {
    $p = $Event.SourceEventArgs.FullPath
    if (Should-IgnorePath $p) { return }
    $script:pending = $true
    $timer.Stop() | Out-Null
    $timer.Start() | Out-Null
}
Register-ObjectEvent $fsw Renamed -SourceIdentifier FileRenamed -Action {
    $p = $Event.SourceEventArgs.FullPath
    if (Should-IgnorePath $p) { return }
    $script:pending = $true
    $timer.Stop() | Out-Null
    $timer.Start() | Out-Null
}

# Timer elapsed handler: perform git add/commit/push
$onTimer = {
    if (-not $script:pending) { return }
    $script:pending = $false

    try {
        Push-Location -LiteralPath $fullPath
        # Stage all
        git add -A
        # If nothing to commit, skip
        $status = git status --porcelain
        if (-not $status) {
            Write-Host "No changes to commit." -ForegroundColor DarkGray
            Pop-Location
            return
        }
        $msg = "auto: changes @ $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
        git commit -m "$msg"
        git push $Remote $Branch
        Write-Host "Changes pushed: $msg" -ForegroundColor Green
        Pop-Location
    } catch {
        Write-Error "Auto-push failed: $_"
        try { Pop-Location } catch {}
    }
}

# Wire timer event
$timerEvent = Register-ObjectEvent -InputObject $timer -EventName Elapsed -SourceIdentifier FileChangeTimer -Action $onTimer

Write-Host "Auto-push watcher is running. Press Enter to stop." -ForegroundColor Green
$timer.Start()
[Console]::ReadLine() | Out-Null

# Cleanup
Unregister-Event -SourceIdentifier FileCreated -ErrorAction SilentlyContinue
Unregister-Event -SourceIdentifier FileChanged -ErrorAction SilentlyContinue
Unregister-Event -SourceIdentifier FileDeleted -ErrorAction SilentlyContinue
Unregister-Event -SourceIdentifier FileRenamed -ErrorAction SilentlyContinue
Unregister-Event -SourceIdentifier FileChangeTimer -ErrorAction SilentlyContinue
$fsw.Dispose()
$timer.Dispose()
Write-Host "Watcher stopped." -ForegroundColor Yellow
