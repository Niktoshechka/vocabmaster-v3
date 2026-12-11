# build-dist.ps1: собирает папку dist с тем, что нужно сайту, и считает файлы.
# Запуск (из папки проекта):  powershell -ExecutionPolicy Bypass -File .\build-dist.ps1
# Дальше папку dist загружают на Cloudflare Pages (см. DEPLOY.md).
# Лимит бесплатного Cloudflare Pages: 20 000 файлов на сайт, до 25 МБ каждый (проверьте актуальные лимиты).

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$dist = Join-Path $root 'dist'

# что не едет на сайт: исходники, отчёты и служебные файлы
$skipDirs = @('.git', '.claude', 'dist', 'cefr', '_originals')
$skipFiles = @('.gitignore', '.gitattributes', '.nojekyll', 'build-dist.ps1', 'cefr-wff.pdf', 'A1_verbs_ALL_250.json',
    'migrate-dicts.ps1', 'TASK_TRAINERS.md', 'REPORT.md', 'REPORT_TRAINERS.md', 'PLANS.md', 'README.md',
    'FIREBASE_SETUP.md', 'PRO_SETUP.md', 'DEPLOY.md', 'PROMPTS.md', 'firestore.rules', 'Thumbs.db', '.DS_Store', 'desktop.ini')

if (Test-Path $dist) { Remove-Item $dist -Recurse -Force }
New-Item -ItemType Directory -Path $dist | Out-Null

$count = 0
$bytes = 0
Get-ChildItem -Path $root -Recurse -File -Force | ForEach-Object {
    $rel = $_.FullName.Substring($root.Length + 1)
    $parts = $rel.Split('\')
    if ($parts | Where-Object { $skipDirs -contains $_ }) { return }
    if ($skipFiles -contains $_.Name) { return }
    if ($_.Extension -in '.bak', '.tmp') { return }
    $target = Join-Path $dist $rel
    $dir = Split-Path -Parent $target
    if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Path $dir -Force | Out-Null }
    Copy-Item $_.FullName $target
    $script:count++
    $script:bytes += $_.Length
}

$mb = [math]::Round($bytes / 1MB, 1)
Write-Host "Готово: $count файлов, $mb МБ в папке dist"
if ($count -gt 19500) { Write-Host "ВНИМАНИЕ: файлов $count, близко к лимиту 20 000. Пора выносить озвучку на отдельное хранилище (R2)." -ForegroundColor Yellow }
if ($count -gt 20000) { Write-Host "ОШИБКА: больше 20 000 файлов, Cloudflare Pages не примет." -ForegroundColor Red; exit 1 }
