# PennyWise

A modern budgeting application with progressive web app capabilities.

## Setup Instructions

### Client Setup

```bash
npm create vite@latest client -- --template react-ts
cd client
npm install
npm install vite-plugin-pwa --save-dev
```

### Server Setup

```bash
mkdir server
cd server
npm init -y

npm install express
npm install typescript ts-node-dev @types/node @types/express --save-dev

npm install prisma @prisma/client
npx prisma init
npm install pg
```

```bash
npx prisma migrate dev --name init    # Run initial migration and update database
npx prisma generate                   # Generate Prisma client (run after editing schema)
npx prisma studio                     # Open Prisma Studio (GUI for your database)
npx prisma migrate dev                # Run migrations in development
npx prisma migrate reset              # Reset the database and apply all migrations
```

## Development Notes

- Update `vite.config.ts` for current app information.
- Build folder structure.
- Move CSS into styles folder and make a `colors.css` file for color variables.
- Make a sidebar and dashboard component.
- Install React Icons, React Router, and start making light and dark mode.

## Git Workflow

### Initial Repository Setup

```bash
git init
git remote add origin https://github.com/xxxx
git add .
git commit -m "Initial commit"
git push -u origin main
```

# Develop Branch

```bash
git branch develop

git checkout develop

# Alternatively, create and switch to develop branch in one command
git checkout -b develop

# Check which branch you're currently on
git branch
```

# Make changes to your files...

```bash
# Stage your changes
git add .

# Commit your changes to develop branch
git commit -m "Your commit message here"

# Push the develop branch to GitHub for the first time
git push -u origin develop

# For subsequent pushes to develop
git push
```

# Merging branches

```bash
# Switch back to main branch
git checkout main

# Pull latest changes from remote main (always do this before merging)
git pull origin main

# Merge develop branch into main
git merge develop

# Push the updated main branch to GitHub
git push origin main
```

### Handling Merge Conflicts

1. Fix conflicts in your editor  
2. Save the files  
3. Stage the resolved files:  
   ```bash
   git add .
   ```
4. Complete the merge:  
   ```bash
   git commit -m "Resolved merge conflicts"
   ```

### Branch Management

```bash
# Delete develop branch locally (optional, once merged)
git branch -d develop

# Delete develop branch on GitHub (optional)
git push origin --delete develop

# To update develop with changes from main (keeping develop in sync)
git checkout develop
git merge main
```

```bash
git status                         # Show status of working directory and staging area
git log --oneline --graph --all    # Visualize branch history
git fetch                          # Fetch changes from remote without merging
git pull --rebase                  # Pull with rebase instead of merge
git stash                          # Stash uncommitted changes
git stash pop                      # Apply stashed changes
git diff                           # Show changes between commits, commit and working tree, etc.
git reset --hard HEAD              # Discard all local changes
```