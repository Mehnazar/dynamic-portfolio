"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Folder, Wrench, Mail, Eye } from "lucide-react";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState({
    projects: 0,
    skills: 0,
    messages: 0,
    views: 0,
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/admin/login");
    }
  }, [status, router]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [projectsRes, skillsRes] = await Promise.all([
          fetch("/api/projects"),
          fetch("/api/skills"),
        ]);

        const projects = await projectsRes.json();
        const skills = await skillsRes.json();

        setStats({
          projects: projects.length || 0,
          skills: skills.length || 0,
          messages: 0,
          views: 0,
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    if (status === "authenticated") {
      fetchStats();
    }
  }, [status]);

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const statCards = [
    {
      name: "Projects",
      value: stats.projects,
      icon: Folder,
      color: "from-blue-500 to-blue-600",
    },
    {
      name: "Skills",
      value: stats.skills,
      icon: Wrench,
      color: "from-purple-500 to-purple-600",
    },
    {
      name: "Messages",
      value: stats.messages,
      icon: Mail,
      color: "from-green-500 to-green-600",
    },
    {
      name: "Page Views",
      value: stats.views,
      icon: Eye,
      color: "from-orange-500 to-orange-600",
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Welcome back, {session.user?.name || session.user?.email}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => (
          <div
            key={stat.name}
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.name}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div
                className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}
              >
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => router.push("/admin/projects")}
            className="px-6 py-4 bg-primary text-white rounded-lg hover:bg-primary/90 transition text-left"
          >
            <div className="font-semibold mb-1">Add New Project</div>
            <div className="text-sm opacity-90">Create a new portfolio project</div>
          </button>
          <button
            onClick={() => router.push("/admin/skills")}
            className="px-6 py-4 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition text-left"
          >
            <div className="font-semibold mb-1">Add New Skill</div>
            <div className="text-sm opacity-90">Add a technical skill</div>
          </button>
          <button
            onClick={() => router.push("/admin/messages")}
            className="px-6 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-left"
          >
            <div className="font-semibold mb-1">View Messages</div>
            <div className="text-sm opacity-90">Check contact form submissions</div>
          </button>
        </div>
      </div>
    </div>
  );
}
