"use client";

import { useEffect, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";

interface Profile {
  fullName: string;
  title: string;
  bio?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  email?: string;
}

export default function Hero() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    fetch("/api/profile")
      .then((res) => res.json())
      .then((data) => setProfile(data))
      .catch((err) => console.error("Error fetching profile:", err));
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-white to-secondary/10 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {profile?.fullName || "Your Name"}
            </span>
          </h1>
          <p className="text-2xl md:text-3xl text-gray-700 mb-6">
            {profile?.title || "Electronics Engineer • AI • Full Stack Developer"}
          </p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {profile?.bio ||
              "Building innovative solutions at the intersection of electronics, artificial intelligence, and web development."}
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-8">
          <a
            href="#projects"
            className="px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-semibold hover:shadow-lg transition"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-white transition"
          >
            Get in Touch
          </a>
        </div>

        <div className="flex items-center justify-center gap-6">
          {profile?.githubUrl && (
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-gray-600 hover:text-primary hover:bg-primary/10 rounded-full transition"
            >
              <Github className="w-6 h-6" />
            </a>
          )}
          {profile?.linkedinUrl && (
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 text-gray-600 hover:text-primary hover:bg-primary/10 rounded-full transition"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          )}
          {profile?.email && (
            <a
              href={`mailto:${profile.email}`}
              className="p-3 text-gray-600 hover:text-primary hover:bg-primary/10 rounded-full transition"
            >
              <Mail className="w-6 h-6" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
