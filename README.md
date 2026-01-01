# Dynamic Portfolio CMS

A modern, full-stack portfolio management system with a public-facing website and an admin dashboard for easy content management. Built with Next.js 14, TypeScript, Prisma, and PostgreSQL.

## Features

### Public Portfolio
- **Modern Hero Section** - Eye-catching introduction with social links
- **Skills Showcase** - Filterable skills by category with proficiency levels
- **Project Portfolio** - Featured projects with detailed pages
- **Contact Form** - Direct messaging system
- **Responsive Design** - Mobile-first, works on all devices

### Admin Dashboard
- **Authentication** - Secure login with NextAuth.js and JWT
- **Profile Management** - Edit personal information and social links
- **Skills Management** - Add, edit, delete technical skills
- **Project Management** - Full CRUD operations for portfolio projects
- **Contact Messages** - View and manage form submissions
- **Dashboard Analytics** - Overview of portfolio statistics

## Tech Stack

- **Frontend:** Next.js 14, React, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL with Prisma ORM
- **Authentication:** NextAuth.js with JWT
- **Icons:** Lucide React
- **Form Handling:** React Hook Form + Zod
- **Styling:** Tailwind CSS with custom theme

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (local or cloud like Neon, Supabase)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd dynamic-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:
   ```env
   # Database
   DATABASE_URL="postgresql://user:password@localhost:5432/portfolio_db"

   # Auth
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-change-in-production"
   ```

4. **Set up the database**
   ```bash
   # Push the schema to your database
   npx prisma db push

   # Generate Prisma client
   npx prisma generate

   # Seed the database with sample data
   npm run db:seed
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## Default Admin Credentials

After seeding the database, you can log in to the admin panel:

- **URL:** [http://localhost:3000/admin/login](http://localhost:3000/admin/login)
- **Email:** admin@example.com
- **Password:** admin123

**⚠️ IMPORTANT:** Change these credentials in production!

## Project Structure

```
dynamic-portfolio/
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Seed data script
├── src/
│   ├── app/
│   │   ├── admin/          # Admin dashboard pages
│   │   │   ├── dashboard/
│   │   │   ├── login/
│   │   │   ├── projects/
│   │   │   └── skills/
│   │   ├── api/            # API routes
│   │   │   ├── auth/
│   │   │   ├── contact/
│   │   │   ├── profile/
│   │   │   ├── projects/
│   │   │   └── skills/
│   │   ├── projects/       # Public project pages
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx        # Homepage
│   ├── components/
│   │   ├── admin/          # Admin components
│   │   └── public/         # Public components
│   ├── lib/
│   │   ├── auth.ts         # NextAuth configuration
│   │   ├── prisma.ts       # Prisma client
│   │   └── utils.ts
│   └── types/
│       └── next-auth.d.ts  # TypeScript declarations
├── .env.example
├── package.json
└── README.md
```

## Database Schema

The application includes 12 main tables:

1. **admins** - Admin user authentication
2. **profile** - Personal information
3. **skills** - Technical skills
4. **expertise** - Main expertise domains
5. **projects** - Portfolio projects
6. **experience** - Work experience
7. **education** - Educational background
8. **certifications** - Certifications and awards
9. **testimonials** - Client testimonials
10. **blog_posts** - Blog articles (optional)
11. **contact_messages** - Contact form submissions
12. **site_settings** - Site configuration

## Available Scripts

```bash
# Development
npm run dev          # Start development server

# Build
npm run build        # Build for production
npm run start        # Start production server

# Database
npm run db:push      # Push schema to database
npm run db:migrate   # Create migration
npm run db:studio    # Open Prisma Studio
npm run db:seed      # Seed database with sample data

# Code Quality
npm run lint         # Run ESLint
```

## Deployment

### Deploy to Vercel

1. **Push your code to GitHub**

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Configure environment variables
   - Deploy

3. **Set up Database**
   - Create a PostgreSQL database (Neon, Supabase, etc.)
   - Add `DATABASE_URL` to Vercel environment variables
   - Run migrations: `npx prisma migrate deploy`
   - Seed data: `npm run db:seed`

### Environment Variables for Production

```env
DATABASE_URL="your-production-database-url"
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="your-production-secret"
```

## Customization

### Updating Colors

Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  primary: "#3B82F6",    // Blue
  secondary: "#06B6D4",  // Cyan
}
```

### Adding New Admin Pages

1. Create page in `src/app/admin/[page-name]/page.tsx`
2. Add API route in `src/app/api/[endpoint]/route.ts`
3. Update sidebar navigation in `src/components/admin/Sidebar.tsx`

### Customizing Content

All content is managed through the admin dashboard. No code changes needed!

## Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT-based authentication
- ✅ Protected admin routes
- ✅ Server-side session validation
- ✅ CSRF protection
- ✅ SQL injection prevention (Prisma ORM)
- ✅ Input validation and sanitization

## Performance Optimizations

- Server-side rendering with Next.js 14
- Optimized images with next/image
- Database query optimization with Prisma
- Efficient caching strategies
- Code splitting and lazy loading

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For issues, questions, or contributions, please open an issue on GitHub.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components inspired by modern design principles
- Icons by [Lucide](https://lucide.dev/)

---

**Happy coding!** 🚀
