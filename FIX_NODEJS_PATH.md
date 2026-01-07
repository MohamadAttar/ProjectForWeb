# Fix Node.js "Not Recognized" Issue

## Quick Fixes

### Solution 1: Restart Your Computer
Sometimes Windows needs a full restart to recognize PATH changes:
1. **Close ALL terminal/PowerShell windows**
2. **Restart your computer**
3. Open a NEW PowerShell/terminal
4. Try: `node --version`

### Solution 2: Close and Reopen Terminal
1. **Close ALL PowerShell/Command Prompt windows** (not just minimize)
2. Open a **NEW** PowerShell window
3. Try: `node --version`

### Solution 3: Manually Add to PATH

1. **Find Node.js Installation:**
   - Usually at: `C:\Program Files\nodejs\`
   - Or: `C:\Program Files (x86)\nodejs\`
   - Or check: `C:\Users\YourUsername\AppData\Roaming\npm`

2. **Add to PATH:**
   - Press `Win + R`, type `sysdm.cpl`, press Enter
   - Click "Advanced" tab
   - Click "Environment Variables"
   - Under "System variables", find "Path"
   - Click "Edit"
   - Click "New"
   - Add: `C:\Program Files\nodejs`
   - Click "OK" on all windows
   - **Close ALL terminal windows**
   - Open a NEW terminal
   - Try: `node --version`

### Solution 4: Reinstall Node.js

1. **Uninstall Node.js:**
   - Settings → Apps → Uninstall Node.js

2. **Download and Reinstall:**
   - Go to: https://nodejs.org/
   - Download LTS version
   - **IMPORTANT:** During installation, make sure "Add to PATH" is checked
   - Complete installation

3. **Restart computer** (recommended)

### Solution 5: Use Full Path (Temporary Workaround)

If you need to run npm immediately, use the full path:

```powershell
# For Node.js
& "C:\Program Files\nodejs\node.exe" --version

# For npm
& "C:\Program Files\nodejs\npm.cmd" --version

# To install dependencies
cd server
& "C:\Program Files\nodejs\npm.cmd" install
```

## Verify Installation

Run these commands in PowerShell (as Administrator if needed):

```powershell
# Check if Node.js exists
Test-Path "C:\Program Files\nodejs\node.exe"

# Check if npm exists
Test-Path "C:\Program Files\nodejs\npm.cmd"

# Check current PATH
$env:PATH -split ';' | Select-String -Pattern 'node'
```

## Common Issues

### Issue: "Execution Policy" Error
If you get execution policy errors:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Issue: Multiple Node.js Installations
Check for multiple installations:
```powershell
Get-Command node -All
```

### Issue: PATH Too Long
Windows has a PATH length limit. If PATH is too long:
- Remove unused entries from PATH
- Or use a PATH manager tool

## Quick Test Script

Create a file `test-node.ps1` and run it:

```powershell
Write-Host "Checking Node.js installation..."
Write-Host ""

# Check common locations
$locations = @(
    "C:\Program Files\nodejs\node.exe",
    "C:\Program Files (x86)\nodejs\node.exe",
    "$env:APPDATA\npm\node.exe"
)

foreach ($loc in $locations) {
    if (Test-Path $loc) {
        Write-Host "✓ Found at: $loc" -ForegroundColor Green
        & $loc --version
    }
}

Write-Host ""
Write-Host "Current PATH entries with 'node':"
$env:PATH -split ';' | Where-Object { $_ -like '*node*' }
```

## Still Not Working?

1. **Check if Node.js is actually installed:**
   - Go to: `C:\Program Files\nodejs\`
   - If folder doesn't exist, Node.js isn't installed properly

2. **Check User vs System PATH:**
   - Node.js might be in User PATH but you're using System terminal
   - Or vice versa

3. **Try Command Prompt instead of PowerShell:**
   - Sometimes PowerShell has different PATH behavior
   - Open Command Prompt (cmd) and try: `node --version`

4. **Check for Antivirus blocking:**
   - Some antivirus software blocks PATH changes
   - Temporarily disable and reinstall Node.js

## After Fixing

Once Node.js works, verify:
```powershell
node --version    # Should show: v18.x.x or similar
npm --version     # Should show: 9.x.x or similar
```

Then proceed with:
```powershell
cd server
npm install
npm run dev
```


