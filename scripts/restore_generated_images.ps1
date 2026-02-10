# Restore generated images from frontend/public/generated to frontend/build/generated
# Run from repository root (PowerShell):
#   powershell -ExecutionPolicy Bypass -File .\scripts\restore_generated_images.ps1

$source = "frontend/public/generated"
$dest = "frontend/build/generated"

if (-not (Test-Path $source)) {
    Write-Error "Source folder '$source' does not exist."
    exit 1
}

if (-not (Test-Path $dest)) {
    New-Item -ItemType Directory -Path $dest -Force | Out-Null
}

$files = Get-ChildItem -Path $source -File
if ($files.Count -eq 0) {
    Write-Host "No files found in '$source' to copy."
    exit 0
}

foreach ($f in $files) {
    $target = Join-Path $dest $f.Name
    Copy-Item $f.FullName -Destination $target -Force
    Write-Host "Copied: $($f.Name) -> $target"
}

Write-Host "Restore complete. Copied $($files.Count) files to '$dest'."