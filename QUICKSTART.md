# Quick Start Guide

Get your Dynamic Portfolio CMS up and running in 5 minutes!

## Prerequisites

- **Node.js** 18 or higher
- **PostgreSQL** database (we recommend [Neon](https://neon.tech) for free cloud hosting)
- **Git** (optional)

## Step 1: Database Setup

### Option A: Neon (Recommended - Free & Easy)

1. Go to [neon.tech](https://neon.tech)
2. Sign up for a free account
3. Create a new project
4. Copy your connection string (starts with `postgresql://`)

### Option B: Local PostgreSQL

1. Install PostgreSQL on your computer
2. Create a database:
   ```sql
   CREATE DATABASE portfolio_db;
   ```
3. Your connection string: `postgresql://user:password@localhost:5432/portfolio_db`

## Step 2: Install & Configure

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Create `.env` file** (copy from `.env.example`)
   ```bash
   cp .env.example .env
   ```

3. **Update `.env`** with your database URL
   ```env
   DATABASE_URL="your-connection-string-here"
   NEXTAUTH_SECRET="change-this-to-something-random"
   ```

## Step 3: Initialize Database

```bash
# Push schema to database
npx prisma db push

# Seed with sample data
npm run db:seed
```

## Step 4: Run the Application

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your portfolio!

## Step 5: Access Admin Panel

1. Go to [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
2. Login with:
   - **Email:** admin@example.com
   - **Password:** admin123

3. **⚠️ IMPORTANT:** Change your password immediately!

## What's Next?

### Customize Your Portfolio

1. **Update Profile**
   - Go to Admin → Profile
   - Add your name, title, bio, and social links

2. **Add Skills**
   - Admin → Skills → Add Skill
   - Add your technical skills with proficiency levels

3. **Create Projects**
   - Admin → Projects → Add Project
   - Showcase your best work

### Customize Appearance

Edit `tailwind.config.ts` to change colors:

```typescript
colors: {
  primary: "#3B82F6",    // Your brand color
  secondary: "#06B6D4",  // Accent color
}
```

### Deploy to Production

See [README.md](README.md) for deployment instructions.

## Common Commands

```bash
# Development
npm run dev              # Start dev server

# Database
npm run db:studio        # Open Prisma Studio (GUI)
npm run db:push          # Update database schema
npm run db:seed          # Add sample data

# Production
npm run build            # Build for production
npm start                # Start production server
```

## Troubleshooting

### "Can't reach database server"
- Check your DATABASE_URL in `.env`
- Make sure your PostgreSQL server is running
- Verify firewall isn't blocking the connection

### "Module not found" errors
- Run `npm install` again
- Delete `node_modules` and `.next`, then run `npm install`

### Build errors
- Make sure all environment variables are set
- Run `npx prisma generate` to regenerate Prisma client

## Need Help?

- **Documentation:** [README.md](README.md)
- **Issues:** Open an issue on GitHub
- **Database GUI:** Run `npm run db:studio` to view your data

---

**You're all set!** Start customizing your portfolio through the admin dashboard. 🎉
