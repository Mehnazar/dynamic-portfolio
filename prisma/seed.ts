import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Create admin user
  const adminPassword = await bcrypt.hash("admin123", 10);
  const admin = await prisma.admin.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      passwordHash: adminPassword,
      name: "Admin User",
    },
  });
  console.log("✅ Admin user created:", admin.email);

  // Create profile
  const profile = await prisma.profile.upsert({
    where: { id: "profile-1" },
    update: {},
    create: {
      id: "profile-1",
      fullName: "Your Name",
      title: "Electronics Engineer • AI Specialist • Full Stack Developer",
      bio: "Passionate about building innovative solutions at the intersection of electronics, artificial intelligence, and web development. With expertise spanning hardware design, machine learning, and modern web technologies.",
      email: "contact@example.com",
      phone: "+1 (555) 123-4567",
      location: "Your City, Country",
      githubUrl: "https://github.com/yourusername",
      linkedinUrl: "https://linkedin.com/in/yourusername",
      yearsExperience: 5,
      projectsCompleted: 15,
      technologiesCount: 42,
      githubRepos: 30,
    },
  });
  console.log("✅ Profile created");

  // Create sample skills
  const skills = [
    { name: "React", category: "fullstack", proficiency: 90, isFeatured: true },
    { name: "Next.js", category: "fullstack", proficiency: 85, isFeatured: true },
    { name: "TypeScript", category: "fullstack", proficiency: 88, isFeatured: true },
    { name: "Node.js", category: "fullstack", proficiency: 85, isFeatured: true },
    { name: "Python", category: "ai-ml", proficiency: 92, isFeatured: true },
    { name: "TensorFlow", category: "ai-ml", proficiency: 85, isFeatured: true },
    { name: "PyTorch", category: "ai-ml", proficiency: 80, isFeatured: true },
    { name: "Arduino", category: "electronics", proficiency: 95, isFeatured: true },
    { name: "Raspberry Pi", category: "electronics", proficiency: 90, isFeatured: true },
    { name: "PCB Design", category: "electronics", proficiency: 85, isFeatured: true },
    { name: "Docker", category: "tools", proficiency: 80, isFeatured: false },
    { name: "Git", category: "tools", proficiency: 90, isFeatured: false },
  ];

  for (const skill of skills) {
    await prisma.skill.create({ data: skill });
  }
  console.log(`✅ Created ${skills.length} skills`);

  // Create expertise domains
  const expertise = [
    {
      title: "Electronics Engineering",
      description: "Design and development of electronic systems, embedded devices, and IoT solutions",
      icon: "⚡",
      subSkills: ["PCB Design", "Embedded Systems", "IoT", "Arduino/Raspberry Pi", "Robotics"],
      orderIndex: 1,
    },
    {
      title: "AI & Machine Learning",
      description: "Building intelligent systems using deep learning and machine learning techniques",
      icon: "🤖",
      subSkills: ["Deep Learning", "Computer Vision", "NLP", "TensorFlow/PyTorch", "Model Deployment"],
      orderIndex: 2,
    },
    {
      title: "Full Stack Development",
      description: "Creating modern web applications with cutting-edge technologies",
      icon: "💻",
      subSkills: ["React/Next.js", "Python/Node.js", "PostgreSQL/MongoDB", "REST APIs", "Docker/Kubernetes"],
      orderIndex: 3,
    },
  ];

  for (const exp of expertise) {
    await prisma.expertise.create({ data: exp });
  }
  console.log(`✅ Created ${expertise.length} expertise domains`);

  // Create sample projects
  const projects = [
    {
      title: "AI-Powered Task Manager",
      slug: "ai-task-manager",
      shortDescription: "Intelligent task management system using NLP to automatically categorize and prioritize tasks based on content analysis.",
      longDescription: "A comprehensive task management application that leverages natural language processing to understand task context, automatically categorize tasks, and suggest optimal scheduling. Built with Next.js, FastAPI, and OpenAI API.",
      category: "ai-ml",
      tags: ["AI", "NLP", "Next.js", "FastAPI", "OpenAI"],
      features: ["Natural language task creation", "AI-powered categorization", "Smart reminders", "Priority suggestions"],
      isFeatured: true,
      status: "completed",
    },
    {
      title: "IoT Weather Station",
      slug: "iot-weather-station",
      shortDescription: "Real-time weather monitoring system with IoT sensors, displaying data on a custom dashboard.",
      longDescription: "An end-to-end IoT solution using ESP32 microcontrollers and various sensors to collect weather data. Data is transmitted to a cloud server and visualized through a React-based dashboard.",
      category: "electronics",
      tags: ["IoT", "ESP32", "React", "MQTT", "Firebase"],
      features: ["Real-time monitoring", "Historical data analysis", "Mobile-responsive dashboard", "Alert system"],
      isFeatured: true,
      status: "completed",
    },
    {
      title: "E-Commerce Platform",
      slug: "ecommerce-platform",
      shortDescription: "Full-featured e-commerce platform with payment integration, inventory management, and admin dashboard.",
      longDescription: "A scalable e-commerce solution built with Next.js and PostgreSQL, featuring Stripe payment integration, real-time inventory tracking, and comprehensive admin tools.",
      category: "fullstack",
      tags: ["Next.js", "PostgreSQL", "Stripe", "Tailwind CSS", "Prisma"],
      features: ["Payment processing", "Inventory management", "Order tracking", "Admin dashboard"],
      isFeatured: true,
      status: "completed",
    },
  ];

  for (const project of projects) {
    await prisma.project.create({ data: project });
  }
  console.log(`✅ Created ${projects.length} projects`);

  console.log("🎉 Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
