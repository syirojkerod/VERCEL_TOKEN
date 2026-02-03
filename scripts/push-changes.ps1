# Skrip: scripts/push-changes.ps1
# Tujuan: tambahkan Git ke PATH session, opsi tambahkan ke PATH user,
# lalu jalankan git add/commit/push dari folder repositori saat ini.

Write-Host "Mulai: menyiapkan Git dan mendorong perubahan..." -ForegroundColor Cyan

# Cari git.exe di lokasi umum
$possible = @(
    "C:\Program Files\Git\cmd\git.exe",
    "C:\Program Files (x86)\Git\cmd\git.exe",
    "C:\Program Files\Git\mingw64\bin\git.exe",
    "C:\Program Files\Git\bin\git.exe"
)
$gitPath = $null
foreach ($p in $possible) {
    if (Test-Path $p) { $gitPath = $p; break }
}

if (-not $gitPath) {
    # fallback: cari secara rekursif (lebih lama)
    Write-Host "Mencari git.exe secara rekursif (bisa butuh waktu)..." -ForegroundColor Yellow
    $found = Get-ChildItem -Path "C:\" -Recurse -Filter git.exe -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($found) { $gitPath = $found.FullName }
}

if (-not $gitPath) {
    Write-Host "git.exe tidak ditemukan. Pastikan Git sudah terinstal." -ForegroundColor Red
    Write-Host "Jika belum, download dan instal dari: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

# Normalisasi ke folder cmd
$gitCmdFolder = Split-Path -Path $gitPath -Parent
if ($gitCmdFolder -like '*mingw64*') {
    # prefer cmd folder jika tersedia
    $alt = Join-Path (Split-Path $gitCmdFolder -Parent) 'cmd'
    if (Test-Path (Join-Path $alt 'git.exe')) { $gitCmdFolder = $alt }
}

Write-Host "Git ditemukan di: $gitPath" -ForegroundColor Green
Write-Host "Menambahkan $gitCmdFolder ke PATH untuk sesi ini..." -ForegroundColor Cyan
$env:Path = "$env:Path;$gitCmdFolder"

# Tampilkan versi
try { & git --version } catch { Write-Host "Gagal menjalankan git lewat PATH" -ForegroundColor Red }

# Opsi: tambahkan ke PATH user permanen
$addUser = Read-Host "Tambahkan Git ke PATH user secara permanen? (y/n)"
if ($addUser -match '^[Yy]') {
    $current = [Environment]::GetEnvironmentVariable('Path','User')
    if (-not ($current.Split(';') -contains $gitCmdFolder)) {
        [Environment]::SetEnvironmentVariable('Path', "$current;$gitCmdFolder", 'User')
        Write-Host "PATH user diperbarui. Tutup dan buka PowerShell baru untuk menerapkannya." -ForegroundColor Green
    } else {
        Write-Host "Git sudah ada di PATH user." -ForegroundColor Yellow
    }
}

# Pastikan berada di root repo (user harus menjalankan dari folder repo)
$cwd = Get-Location
Write-Host "Folder kerja saat ini: $cwd" -ForegroundColor Cyan

# Konfirmasi remote origin
try {
    $remotes = & git remote -v
    Write-Host "Remote saat ini:" -ForegroundColor Cyan
    Write-Host $remotes
} catch {
    Write-Host "Gagal membaca remote. Pastikan folder ini adalah repo git atau tambahkan remote 'origin'." -ForegroundColor Red
}

# Tanyakan pesan commit
$msg = Read-Host "Masukkan pesan commit (default: 'Update: perubahan lokal')"
if ([string]::IsNullOrWhiteSpace($msg)) { $msg = 'Update: perubahan lokal' }

# Jalankan git add/commit/push
try {
    & git status
    & git add -A
    & git commit -m "$msg"
    & git push -u origin main
    Write-Host "Push selesai (atau perintah sudah dijalankan)." -ForegroundColor Green
} catch {
    Write-Host "Terjadi error saat menjalankan perintah git. Lihat pesan di atas." -ForegroundColor Red
}

Write-Host "Selesai." -ForegroundColor Cyan
