# Dynamic Portfolio CMS - Full-Stack Application with Admin Dashboard

Build a complete portfolio management system with a public-facing website and an admin panel for easy content management. The portfolio should showcase Electronics Engineering, AI, and Full Stack Development expertise, with all content editable through a simple admin interface.

## PROJECT OVERVIEW

**Type:** Full-Stack Web Application with CMS (Content Management System)
**Purpose:** Professional portfolio with easy content management
**User Roles:** 
- Public Visitors (view portfolio)
- Admin (manage all content)

## SYSTEM ARCHITECTURE
```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND                             │
│  - Public Portfolio (Next.js)                          │
│  - Admin Dashboard (Next.js)                           │
└─────────────────────────────────────────────────────────┘
                         ↕
┌─────────────────────────────────────────────────────────┐
│                    BACKEND API                          │
│  - REST API (FastAPI or Next.js API Routes)           │
│  - Authentication (JWT)                                 │
│  - File Upload (Images, PDFs)                          │
└─────────────────────────────────────────────────────────┘
                         ↕
┌─────────────────────────────────────────────────────────┐
│                    DATABASE                             │
│  - PostgreSQL or MongoDB                                │
│  - Tables: Profile, Skills, Projects, Experience,      │
│    Education, Certifications, Blog Posts               │
└─────────────────────────────────────────────────────────┘
```

## TECH STACK

### Recommended Stack (Option 1 - Easiest)

**Frontend:** Next.js 14+ with TypeScript
**Backend:** Next.js API Routes (same repo)
**Database:** Neon PostgreSQL (serverless)
**ORM:** Prisma
**Auth:** NextAuth.js
**File Storage:** Uploadthing or Vercel Blob
**Styling:** Tailwind CSS + shadcn/ui
**Forms:** React Hook Form + Zod
**Deployment:** Vercel

### Alternative Stack (Option 2 - Separate Backend)

**Frontend:** Next.js 14+ with TypeScript
**Backend:** FastAPI + Python
**Database:** PostgreSQL (Neon or Supabase)
**ORM:** SQLModel (Python) or Prisma (Node.js)
**Auth:** JWT with FastAPI or NextAuth.js
**File Storage:** AWS S3 or Cloudinary
**Styling:** Tailwind CSS
**Deployment:** Vercel (frontend) + Render (backend)

## DATABASE SCHEMA

### Tables/Collections Required
```sql
-- 1. ADMIN USER (Authentication)
CREATE TABLE admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 2. PROFILE (Personal Information)
CREATE TABLE profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(255) NOT NULL,
  title VARCHAR(255) NOT NULL,
  bio TEXT,
  email VARCHAR(255),
  phone VARCHAR(50),
  location VARCHAR(255),
  profile_image VARCHAR(500),
  resume_pdf VARCHAR(500),
  github_url VARCHAR(255),
  linkedin_url VARCHAR(255),
  twitter_url VARCHAR(255),
  website_url VARCHAR(255),
  years_experience INTEGER,
  projects_completed INTEGER,
  technologies_count INTEGER,
  github_repos INTEGER,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 3. SKILLS (Technical Skills)
CREATE TABLE skills (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL, -- 'electronics', 'ai-ml', 'fullstack', 'tools'
  proficiency INTEGER CHECK (proficiency >= 1 AND proficiency <= 100),
  icon VARCHAR(255),
  order_index INTEGER DEFAULT 0,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 4. EXPERTISE DOMAINS (Main 3 domains)
CREATE TABLE expertise (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL, -- 'Electronics Engineering', 'AI & ML', 'Full Stack'
  description TEXT,
  icon VARCHAR(255),
  sub_skills TEXT[], -- Array of sub-skill names
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 5. PROJECTS
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  short_description TEXT NOT NULL,
  long_description TEXT,
  category VARCHAR(100) NOT NULL, -- 'ai-ml', 'electronics', 'fullstack'
  tags TEXT[], -- Array of tags
  featured_image VARCHAR(500),
  gallery_images TEXT[], -- Array of image URLs
  demo_url VARCHAR(500),
  github_url VARCHAR(500),
  is_featured BOOLEAN DEFAULT false,
  tech_stack JSONB, -- {frontend: [], backend: [], hardware: [], aiml: []}
  features TEXT[],
  challenges TEXT,
  results JSONB, -- [{metric: 'Users', value: '1000+'}]
  start_date DATE,
  end_date DATE,
  status VARCHAR(50) DEFAULT 'completed', -- 'completed', 'in-progress', 'archived'
  order_index INTEGER DEFAULT 0,
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 6. EXPERIENCE
CREATE TABLE experience (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_title VARCHAR(255) NOT NULL,
  company_name VARCHAR(255) NOT NULL,
  company_logo VARCHAR(500),
  location VARCHAR(255),
  employment_type VARCHAR(100), -- 'Full-time', 'Part-time', 'Contract', 'Freelance'
  start_date DATE NOT NULL,
  end_date DATE, -- NULL for current position
  is_current BOOLEAN DEFAULT false,
  description TEXT,
  achievements TEXT[], -- Array of achievement strings
  technologies TEXT[], -- Array of tech used
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 7. EDUCATION
CREATE TABLE education (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  degree VARCHAR(255) NOT NULL, -- 'B.S. Electronics Engineering'
  field_of_study VARCHAR(255),
  institution VARCHAR(255) NOT NULL,
  institution_logo VARCHAR(500),
  location VARCHAR(255),
  start_date DATE NOT NULL,
  end_date DATE,
  is_current BOOLEAN DEFAULT false,
  gpa DECIMAL(3,2),
  description TEXT,
  achievements TEXT[],
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 8. CERTIFICATIONS
CREATE TABLE certifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  issuing_organization VARCHAR(255) NOT NULL,
  issue_date DATE,
  expiry_date DATE,
  credential_id VARCHAR(255),
  credential_url VARCHAR(500),
  badge_image VARCHAR(500),
  description TEXT,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 9. TESTIMONIALS
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name VARCHAR(255) NOT NULL,
  author_title VARCHAR(255) NOT NULL,
  author_company VARCHAR(255),
  author_photo VARCHAR(500),
  content TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  linkedin_url VARCHAR(500),
  is_featured BOOLEAN DEFAULT false,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 10. BLOG POSTS (Optional)
CREATE TABLE blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL, -- Markdown or HTML
  cover_image VARCHAR(500),
  category VARCHAR(100),
  tags TEXT[],
  is_published BOOLEAN DEFAULT false,
  published_date TIMESTAMP,
  reading_time INTEGER, -- in minutes
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 11. CONTACT MESSAGES
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(500),
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false,
  replied BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 12. SITE SETTINGS
CREATE TABLE site_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key VARCHAR(100) UNIQUE NOT NULL, -- 'site_title', 'meta_description', etc.
  value TEXT,
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## ADMIN DASHBOARD STRUCTURE

### Dashboard Routes
```
/admin
├── /login                    # Admin login page
├── /dashboard                # Overview/analytics
├── /profile                  # Edit personal info
├── /skills                   # Manage skills
│   ├── /new                 # Add new skill
│   └── /[id]/edit           # Edit skill
├── /expertise                # Manage expertise domains
│   ├── /new
│   └── /[id]/edit
├── /projects                 # Manage projects
│   ├── /new
│   └── /[id]/edit
├── /experience               # Manage work experience
│   ├── /new
│   └── /[id]/edit
├── /education                # Manage education
│   ├── /new
│   └── /[id]/edit
├── /certifications           # Manage certifications
│   ├── /new
│   └── /[id]/edit
├── /testimonials             # Manage testimonials
│   ├── /new
│   └── /[id]/edit
├── /blog                     # Manage blog posts (optional)
│   ├── /new
│   └── /[id]/edit
├── /messages                 # View contact form submissions
└── /settings                 # Site settings & configuration
```

### Dashboard Layout
```
┌──────────────────────────────────────────────────────────────┐
│  [Logo] Portfolio Admin                    [User] [Logout]   │
├──────────┬───────────────────────────────────────────────────┤
│          │                                                    │
│ Sidebar  │           Main Content Area                       │
│          │                                                    │
│ • Home   │  ┌─────────────────────────────────────────────┐ │
│ • Profile│  │                                             │ │
│ • Skills │  │                                             │ │
│ • Expert.│  │         Content for Selected Page           │ │
│ • Proj.  │  │                                             │ │
│ • Exp.   │  │                                             │ │
│ • Edu.   │  │                                             │ │
│ • Certs  │  │                                             │ │
│ • Testim.│  │                                             │ │
│ • Blog   │  └─────────────────────────────────────────────┘ │
│ • Msgs   │                                                    │
│ • Settings│                                                   │
│          │                                                    │
└──────────┴───────────────────────────────────────────────────┘
```

## ADMIN PANEL PAGES - DETAILED SPECIFICATIONS

### 1. ADMIN LOGIN PAGE

**Route:** `/admin/login`

**Layout:**
```
┌──────────────────────────────────────────────────┐
│                                                  │
│               [Portfolio Logo]                   │
│                                                  │
│              Admin Login                         │
│                                                  │
│  Email    [_________________________]            │
│                                                  │
│  Password [_________________________]            │
│                                                  │
│           [✓] Remember me                        │
│                                                  │
│           [Login Button]                         │
│                                                  │
│           Forgot password?                       │
│                                                  │
└──────────────────────────────────────────────────┘
```

**Features:**
- Email and password authentication
- Form validation
- Error messages for invalid credentials
- JWT token generation
- Redirect to dashboard on success
- Protected routes (redirect to login if not authenticated)

---

### 2. DASHBOARD HOME

**Route:** `/admin/dashboard`

**Layout:**
```
┌──────────────────────────────────────────────────────────────┐
│  Dashboard Overview                                          │
│                                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ Projects │  │ Skills   │  │ Messages │  │ Page     │   │
│  │   15     │  │   42     │  │   3 New  │  │  Views   │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                              │
│  Recent Activity                                             │
│  ┌────────────────────────────────────────────────────┐    │
│  │ • Project "AI Chatbot" updated - 2 hours ago       │    │
│  │ • New message from John Doe - 5 hours ago         │    │
│  │ • Skill "TensorFlow" added - 1 day ago            │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Quick Actions                                               │
│  [+ New Project] [+ New Skill] [View Messages]              │
└──────────────────────────────────────────────────────────────┘
```

**Stats Cards:**
- Total projects
- Total skills
- Unread messages
- Portfolio views (if analytics enabled)

**Recent Activity:**
- Last 10 updates/additions
- Timestamp for each

---

### 3. PROFILE MANAGEMENT

**Route:** `/admin/profile`

**Layout:**
```
┌──────────────────────────────────────────────────────────────┐
│  Personal Information                          [Save Changes]│
│                                                              │
│  Profile Photo                                               │
│  ┌──────────┐                                               │
│  │          │  [Upload New Photo]  [Remove]                │
│  │  Photo   │  Max size: 2MB                                │
│  │          │  Recommended: 400x400px                       │
│  └──────────┘                                               │
│                                                              │
│  Basic Information                                           │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Full Name      [_____________________________]      │    │
│  │                                                     │    │
│  │ Title          [_____________________________]      │    │
│  │                (e.g., Electronics Engineer • AI...)  │    │
│  │                                                     │    │
│  │ Bio            [_____________________________]      │    │
│  │                [_____________________________]      │    │
│  │                [_____________________________]      │    │
│  │                                                     │    │
│  │ Email          [_____________________________]      │    │
│  │                                                     │    │
│  │ Phone          [_____________________________]      │    │
│  │                                                     │    │
│  │ Location       [_____________________________]      │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Social Links                                                │
│  ┌────────────────────────────────────────────────────┐    │
│  │ GitHub         [_____________________________]      │    │
│  │ LinkedIn       [_____________________________]      │    │
│  │ Twitter        [_____________________________]      │    │
│  │ Website        [_____________________________]      │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Resume                                                      │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Current: resume.pdf (uploaded 2 days ago)          │    │
│  │ [Upload New Resume]  [Download]  [Remove]          │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Statistics (Homepage Display)                               │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Years Experience    [___]                           │    │
│  │ Projects Completed  [___]                           │    │
│  │ Technologies Count  [___]                           │    │
│  │ GitHub Repos        [___]                           │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  [Cancel]                              [Save Changes]        │
└──────────────────────────────────────────────────────────────┘
```

**Features:**
- Image upload with preview
- Form validation (email format, URL validation)
- Auto-save draft (optional)
- Success/error notifications
- Preview button (see public view)

---

### 4. SKILLS MANAGEMENT

**Route:** `/admin/skills`

**List View:**
```
┌──────────────────────────────────────────────────────────────┐
│  Skills Management                    [+ Add New Skill]      │
│                                                              │
│  [Search skills...] [Filter: All ▼] [Sort: Name ▼]         │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Name        Category    Proficiency  Featured  Actions│  │
│  ├────────────────────────────────────────────────────┤    │
│  │ React       Full Stack      90%        ✓      [✎][🗑] │  │
│  │ TensorFlow  AI/ML          85%         ✓      [✎][🗑] │  │
│  │ Arduino     Electronics     95%        ✓      [✎][🗑] │  │
│  │ Python      Full Stack      90%        ☐      [✎][🗑] │  │
│  │ PCB Design  Electronics     80%        ☐      [✎][🗑] │  │
│  │ ...                                                  │  │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Showing 1-10 of 42 skills       [1] [2] [3] ... [Next]    │
└──────────────────────────────────────────────────────────────┘
```

**Add/Edit Skill Form:**

**Route:** `/admin/skills/new` or `/admin/skills/[id]/edit`
```
┌──────────────────────────────────────────────────────────────┐
│  ← Back to Skills          Add New Skill      [Save Skill]  │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Skill Name *   [_____________________________]      │    │
│  │                                                     │    │
│  │ Category *     [ Electronics      ▼ ]              │    │
│  │                Options: Electronics, AI/ML,         │    │
│  │                        Full Stack, Tools           │    │
│  │                                                     │    │
│  │ Proficiency *  [========80%========] 80%           │    │
│  │                Drag slider or enter value           │    │
│  │                                                     │    │
│  │ Icon           [Choose Icon ▼]  [Preview: 🔧]     │    │
│  │                                                     │    │
│  │ Featured       [✓] Display on skills section       │    │
│  │                                                     │    │
│  │ Display Order  [___] (0 = first)                   │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  [Cancel]                                   [Save Skill]     │
└──────────────────────────────────────────────────────────────┘
```

**Features:**
- Drag-and-drop reordering (optional)
- Bulk actions (delete multiple)
- Quick edit (inline editing)
- Category filtering
- Icon picker (predefined set or emoji)

---

### 5. EXPERTISE DOMAINS MANAGEMENT

**Route:** `/admin/expertise`

**List View (Only 3 main domains):**
```
┌──────────────────────────────────────────────────────────────┐
│  Expertise Domains                                           │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ 1. ⚡ Electronics Engineering            [Edit]     │    │
│  │    • PCB Design                                     │    │
│  │    • Embedded Systems                               │    │
│  │    • IoT                                            │    │
│  │    • Arduino/Raspberry Pi                           │    │
│  │    • Robotics                                       │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ 2. 🤖 AI & Machine Learning             [Edit]     │    │
│  │    • Deep Learning                                  │    │
│  │    • Computer Vision                                │    │
│  │    • NLP                                            │    │
│  │    • TensorFlow/PyTorch                            │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ 3. 💻 Full Stack Development            [Edit]     │    │
│  │    • React/Next.js                                  │    │
│  │    • Python/Node.js                                 │    │
│  │    • PostgreSQL/MongoDB                             │    │
│  │    • REST APIs                                      │    │
│  │    • Docker/Kubernetes                              │    │
│  └────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────┘
```

**Edit Expertise Form:**
```
┌──────────────────────────────────────────────────────────────┐
│  ← Back             Edit Expertise Domain     [Save Changes] │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Title *        [_____________________________]      │    │
│  │                (e.g., Electronics Engineering)       │    │
│  │                                                     │    │
│  │ Icon           [⚡]  [Choose Icon]                  │    │
│  │                                                     │    │
│  │ Description    [_____________________________]      │    │
│  │                [_____________________________]      │    │
│  │                                                     │    │
│  │ Sub-Skills *   [_____________________________]      │    │
│  │                [+ Add Another]                      │    │
│  │                • PCB Design                  [×]    │    │
│  │                • Embedded Systems            [×]    │    │
│  │                • IoT                         [×]    │    │
│  │                [+ Add Another]                      │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  [Cancel]                              [Save Changes]        │
└──────────────────────────────────────────────────────────────┘
```

---

### 6. PROJECTS MANAGEMENT

**Route:** `/admin/projects`

**List View:**
```
┌──────────────────────────────────────────────────────────────┐
│  Projects                              [+ Add New Project]   │
│                                                              │
│  [Search projects...] [Filter: All ▼] [Sort: Date ▼]       │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ [Image] Title          Category  Featured  Actions │    │
│  ├────────────────────────────────────────────────────┤    │
│  │ [📷]   AI Task Manager  AI/ML      ✓      [✎][👁][🗑] │  │
│  │ [📷]   IoT Weather     Electronics ☐      [✎][👁][🗑] │  │
│  │ [📷]   E-commerce      Full Stack  ✓      [✎][👁][🗑] │  │
│  │ ...                                                  │  │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Showing 1-10 of 15 projects          [1] [2] [Next]       │
└──────────────────────────────────────────────────────────────┘
```

**Add/Edit Project Form:**

**Route:** `/admin/projects/new` or `/admin/projects/[id]/edit`
```
┌──────────────────────────────────────────────────────────────┐
│  ← Back to Projects     Add New Project      [Save Project] │
│                                                              │
│  Basic Information                                           │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Project Title *    [_____________________________]  │    │
│  │                                                     │    │
│  │ Slug *             [_____________________________]  │    │
│  │                    Auto-generated from title        │    │
│  │                                                     │    │
│  │ Category *         [ AI/ML              ▼ ]        │    │
│  │                    (AI/ML, Electronics, Full Stack) │    │
│  │                                                     │    │
│  │ Short Desc. *      [_____________________________]  │    │
│  │                    [_____________________________]  │    │
│  │                    (Shown on project cards, 150 chars)│  │
│  │                                                     │    │
│  │ Long Description   [_____________________________]  │    │
│  │                    [_____________________________]  │    │
│  │                    [_____________________________]  │    │
│  │                    (Full project details)           │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Images                                                      │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Featured Image *                                    │    │
│  │ [Upload Image]  OR  [Paste URL]                    │    │
│  │ [Preview: ____________]                             │    │
│  │                                                     │    │
│  │ Gallery Images (Optional)                           │    │
│  │ [+ Add Image]  [+ Add Image]  [+ Add Image]        │    │
│  │ [Preview 1] [Preview 2] [Preview 3]                │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Links                                                       │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Live Demo URL      [_____________________________]  │    │
│  │ GitHub URL         [_____________________________]  │    │
│  │ Documentation URL  [_____________________________]  │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Tech Stack                                                  │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Frontend   [React] [×]  [Next.js] [×]  [+ Add]     │    │
│  │ Backend    [FastAPI] [×]  [PostgreSQL] [×]  [+ Add]│    │
│  │ AI/ML      [OpenAI] [×]  [TensorFlow] [×]  [+ Add] │    │
│  │ Hardware   [Arduino] [×]  [ESP32] [×]  [+ Add]     │    │
│  │ Tools      [Docker] [×]  [Vercel] [×]  [+ Add]     │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Features                                                    │
│  ┌────────────────────────────────────────────────────┐    │
│  │ • [Natural language task creation_______] [×]      │    │
│  │ • [AI-powered categorization___________] [×]      │    │
│  │ • [Smart reminders____________________] [×]      │    │
│  │ [+ Add Feature]                                     │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Results & Metrics                                           │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Metric: [Active Users___] Value: [1000+____] [×]  │    │
│  │ Metric: [Satisfaction___] Value: [95%______] [×]  │    │
│  │ [+ Add Metric]                                      │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Challenges                                                  │
│  ┌────────────────────────────────────────────────────┐    │
│  │ [Describe technical challenges faced and how       │    │
│  │  you solved them_______________________________]   │    │
│  │ [___________________________________________]      │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Tags                                                        │
│  ┌────────────────────────────────────────────────────┐    │
│  │ [AI] [×]  [Chatbot] [×]  [Next.js] [×]  [+ Add]   │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Project Dates                                               │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Start Date  [MM/DD/YYYY]                           │    │
│  │ End Date    [MM/DD/YYYY]  OR  [✓] Ongoing         │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Display Options                                             │
│  ┌────────────────────────────────────────────────────┐    │
│  │ [✓] Featured (Show on homepage)                    │    │
│  │ [ ] Published (Visible to public)                  │    │
│  │ Order: [___] (0 = first)                           │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  [Cancel]  [Save as Draft]              [Save & Publish]    │
└──────────────────────────────────────────────────────────────┘
```

**Features:**
- Rich text editor for long description (TinyMCE or Tiptap)
- Image upload with drag-and-drop
- Multi-image gallery
- Tag input with autocomplete
- Auto-generate slug from title
- Preview button (see how it looks on public site)
- Draft/Published status

---

### 7. EXPERIENCE MANAGEMENT

**Route:** `/admin/experience`

**List View:**
```
┌──────────────────────────────────────────────────────────────┐
│  Work Experience                   [+ Add New Experience]    │
│                                                              │
│  Timeline View                                               │
│  ┌────────────────────────────────────────────────────┐    │
│  │ 2024 - Present                             [✎][🗑] │    │
│  │ Senior Full Stack Engineer                          │    │
│  │ Tech Company Inc.                                   │    │
│  │ • Led development of AI platform                    │    │
│  │ • Managed team of 5 engineers                       │    │
│  │                                                     │    │
│  │ 2022 - 2024                                [✎][🗑] │    │
│  │ AI Research Engineer                                │    │
│  │ University Lab                                      │    │
│  │ • Published 3 research papers                       │    │
│  │                                                     │    │
│  │ ...                                                 │    │
│  └────────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────────┘
```

**Add/Edit Experience Form:**
```
┌──────────────────────────────────────────────────────────────┐
│  ← Back            Add Work Experience       [Save Entry]    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Job Title *        [_____________________________]  │    │
│  │                                                     │    │
│  │ Company Name *     [_____________________________]  │    │
│  │                                                     │    │
│  │ Company Logo       [Upload Logo]  [Preview]        │    │
│  │                                                     │    │
│  │ Location           [_____________________________]  │    │
│  │                    (e.g., San Francisco, CA)        │    │
│  │                                                     │    │
│  │ Employment Type    [ Full-time         ▼ ]         │    │
│  │                                                     │    │
│  │ Start Date *       [MM/YYYY]                        │    │
│  │ End Date           [MM/YYYY]  OR  [✓] Current Job  │    │
│  │                                                     │    │
│  │ Description        [_____________________________]  │    │
│  │                    [_____________________________]  │    │
│  │                                                     │    │
│  │ Key Achievements                                    │    │
│  │ • [Led development of AI platform_____] [×]        │    │
│  │ • [Managed team of 5 engineers________] [×]        │    │
│  │ • [Increased performance by 40%_______] [×]        │    │
│  │ [+ Add Achievement]                                 │    │
│  │                                                     │    │
│  │ Technologies Used                                   │    │
│  │ [React] [×] [Python] [×] [AWS] [×]  [+ Add]       │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  [Cancel]                                  [Save Entry]      │
└──────────────────────────────────────────────────────────────┘
```

---

### 8. EDUCATION MANAGEMENT

**Route:** `/admin/education`

**Add/Edit Education Form:**
```
┌──────────────────────────────────────────────────────────────┐
│  ← Back            Add Education Entry       [Save Entry]    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Degree *           [_____________________________]  │    │
│  │                    (e.g., B.S. Electronics Engineering)│  │
│  │                                                     │    │
│  │ Field of Study     [_____________________________]  │    │
│  │                                                     │    │
│  │ Institution *      [_____________________________]  │    │
│  │                                                     │    │
│  │ Institution Logo   [Upload Logo]  [Preview]        │    │
│  │                                                     │    │
│  │ Location           [_____________________________]  │    │
│  │                                                     │    │
│  │ Start Date *       [MM/YYYY]                        │    │
│  │ End Date           [MM/YYYY]  OR  [✓] Currently Studying│ │
│  │                                                     │    │
│  │ GPA                [___.___ / 4.0]                  │    │
│  │                                                     │    │
│  │ Description        [_____________________________]  │    │
│  │                    [_____________________________]  │    │
│  │                                                     │    │
│  │ Achievements                                        │    │
│  │ • [Graduated with Honors______________] [×]        │    │
│  │ • [Dean's List - 4 semesters__________] [×]        │    │
│  │ [+ Add Achievement]                                 │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  [Cancel]                                  [Save Entry]      │
└──────────────────────────────────────────────────────────────┘
```

---

### 9. CERTIFICATIONS MANAGEMENT

**Route:** `/admin/certifications`

**Add/Edit Certification Form:**
```
┌──────────────────────────────────────────────────────────────┐
│  ← Back          Add Certification           [Save Entry]    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Certificate Name * [_____________________________]  │    │
│  │                                                     │    │
│  │ Issuing Org. *     [_____________________________]  │    │
│  │                                                     │    │
│  │ Badge Image        [Upload]  [Preview]             │    │
│  │                                                     │    │
│  │ Issue Date         [MM/YYYY]                        │    │
│  │ Expiry Date        [MM/YYYY]  OR  [✓] No Expiry   │    │
│  │                                                     │    │
│  │ Credential ID      [_____________________________]  │    │
│  │ Credential URL     [_____________________________]  │    │
│  │                                                     │    │
│  │ Description        [_____________________________]  │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  [Cancel]                                  [Save Entry]      │
└──────────────────────────────────────────────────────────────┘
```

---

### 10. TESTIMONIALS MANAGEMENT

**Route:** `/admin/testimonials`

**Add/Edit Testimonial Form:**
```
┌──────────────────────────────────────────────────────────────┐
│  ← Back           Add Testimonial            [Save Entry]    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Author Name *      [_____________________________]  │    │
│  │                                                     │    │
│  │ Author Title *     [_____________________________]  │    │
│  │                    (e.g., CTO, Tech Startup Inc.)   │    │
│  │                                                     │    │
│  │ Company            [_____________________________]  │    │
│  │                                                     │    │
│  │ Author Photo       [Upload Photo]  [Preview]       │    │
│  │                                                     │    │
│  │ Testimonial Text * [_____________________________]  │    │
│  │                    [_____________________________]  │    │
│  │                    [_____________________________]  │    │
│  │                                                     │    │
│  │ Rating             [★★★★★] 5 out of 5             │    │
│  │                                                     │    │
│  │ LinkedIn Profile   [_____________________________]  │    │
│  │                                                     │    │
│  │ [✓] Featured (Show in carousel)                    │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  [Cancel]                                  [Save Entry]      │
└──────────────────────────────────────────────────────────────┘
```

---

### 11. CONTACT MESSAGES

**Route:** `/admin/messages`

**Messages Inbox:**
```
┌──────────────────────────────────────────────────────────────┐
│  Contact Messages                           [Mark All Read]  │
│                                                              │
│  [Search messages...] [Filter: Unread ▼]                    │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ 🔵 John Doe - Project Inquiry                       │    │
│  │    john@example.com • 2 hours ago                   │    │
│  │    "Hi, I'm interested in collaborating on..."      │    │
│  │    [View Details] [Mark as Read] [Delete]          │    │
│  ├────────────────────────────────────────────────────┤    │
│  │ ⚪ Sarah Smith - Job Opportunity                    │    │
│  │    sarah@company.com • 1 day ago                    │    │
│  │    "We have an exciting position..."                │    │
│  │    [View Details] [Mark as Read] [Delete]          │    │
│  ├────────────────────────────────────────────────────┤    │
│  │ ...                                                 │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Showing 1-10 of 23 messages        [1] [2] [3] [Next]     │
└──────────────────────────────────────────────────────────────┘
```

**Message Detail Modal:**
```
┌──────────────────────────────────────────────────────────────┐
│  Message Details                                    [✕ Close]│
│                                                              │
│  From: John Doe <john@example.com>                          │
│  Subject: Project Inquiry                                    │
│  Received: 2 hours ago                                       │
│                                                              │
│  Message:                                                    │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Hi,                                                 │    │
│  │                                                     │    │
│  │ I'm interested in collaborating on an AI project.  │    │
│  │ Could we schedule a call to discuss?               │    │
│  │                                                     │    │
│  │ Best regards,                                       │    │
│  │ John                                                │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  [Reply via Email] [Mark as Replied] [Delete]              │
└──────────────────────────────────────────────────────────────┘
```

---

### 12. SITE SETTINGS

**Route:** `/admin/settings`
```
┌──────────────────────────────────────────────────────────────┐
│  Site Settings                             [Save Settings]   │
│                                                              │
│  General Settings                                            │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Site Title         [_____________________________]  │    │
│  │ Meta Description   [_____________________________]  │    │
│  │                    [_____________________________]  │    │
│  │ Site URL           [_____________________________]  │    │
│  │ Contact Email      [_____________________________]  │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  SEO Settings                                                │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Keywords (comma-separated)                          │    │
│  │ [portfolio, engineer, AI, electronics, fullstack]   │    │
│  │                                                     │    │
│  │ Google Analytics ID  [_____________________________]│    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Email Settings                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ SMTP Server        [_____________________________]  │    │
│  │ SMTP Port          [_____________________________]  │    │
│  │ SMTP Username      [_____________________________]  │    │
│  │ SMTP Password      [_____________________________]  │    │
│  │                                                     │    │
│  │ [✓] Send email notifications for new messages      │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  Theme Settings                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │ Primary Color      [#3B82F6] [Color Picker]        │    │
│  │ Secondary Color    [#06B6D4] [Color Picker]        │    │
│  │                                                     │    │
│  │ [ ] Enable Dark Mode Toggle on Public Site         │    │
│  └────────────────────────────────────────────────────┘    │
│                                                              │
│  [Cancel]                              [Save Settings]       │
└──────────────────────────────────────────────────────────────┘
```

---

## API ENDPOINTS

### Authentication
```
POST   /api/admin/login          # Admin login
POST   /api/admin/logout         # Admin logout
GET    /api/admin/me             # Get current admin info
```

### Profile
```
GET    /api/profile              # Get profile data
PUT    /api/profile              # Update profile
POST   /api/profile/upload-photo # Upload profile photo
POST   /api/profile/upload-resume# Upload resume PDF
```

### Skills
```
GET    /api/skills               # Get all skills
POST   /api/skills               # Create new skill
GET    /api/skills/:id           # Get single skill
PUT    /api/skills/:id           # Update skill
DELETE /api/skills/:id           # Delete skill
PUT    /api/skills/reorder       # Reorder skills
```

### Expertise
```
GET    /api/expertise            # Get all expertise domains
GET    /api/expertise/:id        # Get single domain
PUT    /api/expertise/:id        # Update domain
```

### Projects
```
GET    /api/projects             # Get all projects
GET    /api/projects/featured    # Get featured projects
POST   /api/projects             # Create new project
GET    /api/projects/:slug       # Get single project
PUT    /api/projects/:slug       # Update project
DELETE /api/projects/:slug       # Delete project
POST   /api/projects/upload-image# Upload project image
```

### Experience
```
GET    /api/experience           # Get all experience
POST   /api/experience           # Create new entry
GET    /api/experience/:id       # Get single entry
PUT    /api/experience/:id       # Update entry
DELETE /api/experience/:id       # Delete entry
```

### Education
```
GET    /api/education            # Get all education
POST   /api/education            # Create new entry
GET    /api/education/:id        # Get single entry
PUT    /api/education/:id        # Update entry
DELETE /api/education/:id        # Delete entry
```

### Certifications
```
GET    /api/certifications       # Get all certifications
POST   /api/certifications       # Create new entry
GET    /api/certifications/:id   # Get single entry
PUT    /api/certifications/:id   # Update entry
DELETE /api/certifications/:id   # Delete entry
```

### Testimonials
```
GET    /api/testimonials         # Get all testimonials
GET    /api/testimonials/featured# Get featured testimonials
POST   /api/testimonials         # Create new entry
GET    /api/testimonials/:id     # Get single entry
PUT    /api/testimonials/:id     # Update entry
DELETE /api/testimonials/:id     # Delete entry
```

### Contact Messages
```
POST   /api/contact              # Submit contact form (public)
GET    /api/admin/messages       # Get all messages (admin)
GET    /api/admin/messages/:id   # Get single message
PUT    /api/admin/messages/:id/read # Mark as read
DELETE /api/admin/messages/:id   # Delete message
```

### Settings
```
GET    /api/settings             # Get all settings
PUT    /api/settings             # Update settings
```

---

## FORM VALIDATION RULES

### Profile
- Full Name: Required, 2-100 chars
- Title: Required, 5-200 chars
- Bio: Optional, max 1000 chars
- Email: Required, valid email format
- Phone: Optional, valid phone format
- URLs: Optional, valid URL format

### Skills
- Name: Required, 2-100 chars, unique
- Category: Required, one of predefined values
- Proficiency: Required, 1-100 integer

### Projects
- Title: Required, 5-200 chars
- Slug: Required, URL-safe, unique
- Short Description: Required, 50-300 chars
- Category: Required, one of predefined values
- Featured Image: Required, max 2MB, jpg/png/webp
- Demo URL: Optional, valid URL
- GitHub URL: Optional, valid GitHub URL

### Experience
- Job Title: Required, 3-100 chars
- Company: Required, 2-100 chars
- Start Date: Required, valid date
- End Date: Optional, must be after start date

### Contact Form (Public)
- Name: Required, 2-100 chars
- Email: Required, valid email
- Subject: Optional, max 200 chars
- Message: Required, 20-2000 chars

---

## FILE UPLOAD SPECIFICATIONS

### Image Uploads

**Profile Photo:**
- Max size: 2MB
- Formats: JPG, PNG, WebP
- Recommended: 400x400px (square)
- Auto-resize to 400x400

**Project Images:**
- Max size: 5MB per image
- Formats: JPG, PNG, WebP
- Recommended: 1200x675px (16:9 ratio)
- Max 10 images per project

**Company/Institution Logos:**
- Max size: 1MB
- Formats: PNG, SVG (preferred)
- Recommended: 200x200px
- Transparent background preferred

### Document Uploads

**Resume PDF:**
- Max size: 5MB
- Format: PDF only
- Filename: Sanitized, unique

### Storage Options

**Option 1: Vercel Blob** (Recommended for Next.js)
```bash
npm install @vercel/blob
```

**Option 2: Uploadthing** (Easy setup)
```bash
npm install uploadthing
```

**Option 3: Cloudinary** (Feature-rich)
```bash
npm install cloudinary
```

**Option 4: AWS S3** (Full control)
```bash
npm install @aws-sdk/client-s3
```

---

## SECURITY FEATURES

### Authentication
- Admin login required for all admin routes
- JWT tokens with 7-day expiration
- HTTP-only cookies for token storage
- Secure password hashing (bcrypt)
- Rate limiting on login endpoint (5 attempts/hour)

### Authorization
- Verify admin token on all protected routes
- Role-based access (admin only)
- CSRF protection for forms

### Input Validation
- Server-side validation for all inputs
- XSS prevention (sanitize HTML)
- SQL injection prevention (use ORM/parameterized queries)
- File upload validation (type, size, malware scan)

### API Security
- CORS configured (admin domain only)
- Rate limiting on API endpoints
- Input sanitization
- Error messages (no sensitive info in production)

---

## RESPONSIVE DESIGN REQUIREMENTS

### Admin Panel
- Desktop-first design
- Sidebar navigation on desktop
- Mobile: Hamburger menu + slide-out sidebar
- Forms: Single column on mobile, multi-column on desktop
- Tables: Horizontal scroll on mobile or cards view

### Public Portfolio
- Mobile-first design
- Breakpoints: 640px, 768px, 1024px, 1280px
- Touch-friendly buttons (min 44x44px)
- Optimized images for mobile

---

## PERFORMANCE REQUIREMENTS

### Admin Panel
- Page load: <2s
- Form submission: <500ms
- Image upload: Progress indicator
- Data tables: Pagination (20 items/page)

### Public Portfolio
- Lighthouse score: 90+ (all categories)
- LCP: <2.5s
- FID: <100ms
- CLS: <0.1
- Image optimization: next/image
- Code splitting: Route-based

---

## DEPLOYMENT GUIDE

### Environment Variables

**Development (.env.local):**
```env
# Database
DATABASE_URL="postgresql://..."

# Auth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# File Upload (Choose one)
UPLOADTHING_SECRET="..."
VERCEL_BLOB_READ_WRITE_TOKEN="..."

# Email (Optional)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# Analytics (Optional)
NEXT_PUBLIC_GA_ID="G-XXXXXXXXXX"
```

**Production (Vercel):**
- Add same variables in Vercel dashboard
- Environment: Production, Preview, Development

### Database Migration

**Initial setup:**
```bash
# Install Prisma
npm install prisma @prisma/client

# Initialize Prisma
npx prisma init

# Create migration
npx prisma migrate dev --name init

# Generate Prisma client
npx prisma generate
```

**Update schema:**
```bash
# After schema changes
npx prisma migrate dev --name description_of_changes

# Deploy to production
npx prisma migrate deploy
```

### Deployment Steps

**1. Database Setup:**
- Create Neon database (https://neon.tech)
- Copy connection string
- Run migrations

**2. Vercel Deployment:**
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

**3. Initial Admin User:**
- Run seed script or manual SQL:
```sql
INSERT INTO admins (email, password_hash, name)
VALUES ('admin@example.com', '$2b$...', 'Admin User');
```

---

## TESTING REQUIREMENTS

### Manual Testing Checklist

**Admin Authentication:**
- [ ] Can login with valid credentials
- [ ] Cannot login with invalid credentials
- [ ] Logout works
- [ ] Protected routes redirect to login
- [ ] Token expires after 7 days

**Profile Management:**
- [ ] Can view profile
- [ ] Can update all fields
- [ ] Can upload profile photo
- [ ] Can upload resume PDF
- [ ] Changes reflect on public site

**Skills Management:**
- [ ] Can add new skill
- [ ] Can edit skill
- [ ] Can delete skill
- [ ] Can reorder skills
- [ ] Featured skills show on homepage

**Projects Management:**
- [ ] Can add new project
- [ ] Can edit project
- [ ] Can delete project
- [ ] Can upload images
- [ ] Featured projects show on homepage
- [ ] Project detail page works

**Experience/Education:**
- [ ] Can add entries
- [ ] Can edit entries
- [ ] Can delete entries
- [ ] Timeline displays correctly

**Contact Messages:**
- [ ] Public form submits successfully
- [ ] Messages appear in admin inbox
- [ ] Can mark as read
- [ ] Can delete messages

---

## DELIVERABLES

### Complete Application

1. **Frontend (Next.js)**
   - Public portfolio pages
   - Admin dashboard
   - All forms and UI
   - Responsive design

2. **Backend (API Routes or FastAPI)**
   - All API endpoints
   - Authentication
   - File upload handling
   - Database operations

3. **Database Schema**
   - Prisma schema file
   - Migration files
   - Seed data script

4. **Documentation**
   - README.md (setup instructions)
   - Admin user guide
   - API documentation
   - Environment variables guide
   - Deployment guide

5. **Assets**
   - Placeholder images
   - Default profile photo
   - Sample data

---

## TIMELINE ESTIMATE

**Week 1: Backend & Database**
- Day 1-2: Database schema, Prisma setup
- Day 3-4: API endpoints (CRUD operations)
- Day 5: Authentication, file upload

**Week 2: Admin Panel**
- Day 1-2: Admin layout, navigation, dashboard
- Day 3: Profile, skills, expertise forms
- Day 4: Projects management
- Day 5: Experience, education, certifications

**Week 3: Public Portfolio**
- Day 1-2: Homepage (all sections)
- Day 3: Project detail pages
- Day 4: Contact form, footer
- Day 5: Polish, animations

**Week 4: Testing & Deployment**
- Day 1-2: Testing, bug fixes
- Day 3: Performance optimization
- Day 4: SEO, analytics
- Day 5: Deployment, documentation

**Total: 4 weeks (20 days)**

---

## SUCCESS CRITERIA

The portfolio CMS should:

✅ **Functionality:**
- Admin can manage all content without coding
- Public site updates instantly when content changes
- All forms work correctly with validation
- File uploads successful
- Contact form delivers messages

✅ **User Experience:**
- Admin panel intuitive and easy to use
- Forms clear with helpful labels
- Success/error messages visible
- Loading states for async operations
- Mobile-friendly admin panel

✅ **Performance:**
- Fast page loads (<3s)
- Smooth animations
- Optimized images
- Efficient database queries

✅ **Security:**
- Admin routes protected
- Passwords hashed
- Input validated and sanitized
- File uploads secure
- No sensitive data exposed

✅ **Maintainability:**
- Clean, documented code
- Easy to add new features
- Simple deployment process
- Database migrations tracked

---

Build this complete portfolio CMS that makes content management effortless while showcasing technical expertise professionally!