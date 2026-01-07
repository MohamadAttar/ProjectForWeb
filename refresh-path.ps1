# Refresh PATH in current PowerShell session
# Run this script: .\refresh-path.ps1

Write-Host "Refreshing PATH..." -ForegroundColor Yellow

# Refresh PATH from environment
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

Write-Host "PATH refreshed!" -ForegroundColor Green
Write-Host ""

# Test Node.js
Write-Host "Testing Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found" -ForegroundColor Red
}

# Test npm
Write-Host "Testing npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "✓ npm: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ npm not found" -ForegroundColor Red
}

Write-Host ""
Write-Host "You can now use 'npm' commands!" -ForegroundColor Green


