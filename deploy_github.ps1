# 1. Initialize Local Repository
Write-Host "Initializing Git Repository..."
git init

# 2. Add all files
Write-Host "Staging files..."
git add .

# 3. Initial Commit
Write-Host "Committing changes..."
git commit -m "Initial commit"

# 4. Set branch to main
Write-Host "Setting main branch..."
git branch -M main

# 5. Add remote origin
Write-Host "Adding GitHub remote..."
git remote add origin https://github.com/yaarzee/mercedes-amg.git

# 6. Push to GitHub
Write-Host "Pushing to GitHub..."
git push -u origin main

Write-Host "Done! Your project is now on GitHub."
