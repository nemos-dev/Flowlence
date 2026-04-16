"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import {
  Star,
  MapPin,
  Clock,
  Calendar,
  Globe,
  Edit,
  Camera,
  Briefcase,
  CheckCircle,
  Settings,
  Bell,
  Shield,
  CreditCard,
} from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "overview", label: "Overview", icon: Briefcase },
  { id: "settings", label: "Settings", icon: Settings },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
];

const mockUser = {
  name: "John Doe",
  email: "john.doe@example.com",
  role: "Full-Stack Developer",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&crop=face",
  location: "New York, USA",
  rating: 4.9,
  reviews: 156,
  completedProjects: 89,
  memberSince: "2022",
  responseTime: "1 hour",
  languages: ["English", "Spanish"],
  bio: "Passionate full-stack developer with 5+ years of experience building modern web applications. Specialized in React, Node.js, and cloud technologies.",
  skills: ["React", "Node.js", "TypeScript", "PostgreSQL", "AWS", "Docker"],
  hourlyRate: 75,
};

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Profile Header */}
          <div className="bg-card border border-border rounded-2xl p-6 mb-8">
            <div className="flex flex-col sm:flex-row gap-6">
              {/* Avatar */}
              <div className="relative group">
                <img
                  src={mockUser.avatar}
                  alt={mockUser.name}
                  className="w-32 h-32 rounded-2xl object-cover ring-4 ring-primary/20"
                />
                <button className="absolute inset-0 bg-background/80 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera className="w-6 h-6 text-foreground" />
                </button>
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-2xl font-bold text-card-foreground">
                      {mockUser.name}
                    </h1>
                    <p className="text-primary font-medium">{mockUser.role}</p>
                    <div className="flex items-center gap-1 mt-1 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {mockUser.location}
                    </div>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Edit className="w-4 h-4" />
                    Edit Profile
                  </Button>
                </div>

                {/* Stats */}
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    <span className="font-bold text-card-foreground">{mockUser.rating}</span>
                    <span className="text-muted-foreground">
                      ({mockUser.reviews} reviews)
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Briefcase className="w-5 h-5" />
                    <span>{mockUser.completedProjects} projects completed</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-5 h-5" />
                    <span>Member since {mockUser.memberSince}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-colors",
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === "overview" && (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Column */}
              <div className="lg:col-span-2 space-y-6">
                {/* About */}
                <section className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="text-xl font-semibold text-card-foreground mb-4">About Me</h2>
                  <p className="text-muted-foreground leading-relaxed">{mockUser.bio}</p>
                </section>

                {/* Skills */}
                <section className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="text-xl font-semibold text-card-foreground mb-4">Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {mockUser.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-4 py-2 bg-secondary text-secondary-foreground rounded-xl font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>

                {/* Recent Projects */}
                <section className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="text-xl font-semibold text-card-foreground mb-4">
                    Recent Projects
                  </h2>
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="flex items-start gap-4 p-4 bg-secondary/30 rounded-xl"
                      >
                        <div className="w-16 h-16 bg-secondary rounded-lg flex items-center justify-center">
                          <Briefcase className="w-8 h-8 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-card-foreground">
                            E-commerce Platform Development
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            Full-stack development of a modern e-commerce platform with
                            payment integration.
                          </p>
                          <div className="flex items-center gap-4 mt-2">
                            <span className="flex items-center gap-1 text-sm text-primary">
                              <CheckCircle className="w-4 h-4" />
                              Completed
                            </span>
                            <span className="text-sm text-muted-foreground">
                              January 2024
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                {/* Quick Stats */}
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="text-xl font-semibold text-card-foreground mb-4">
                    Quick Stats
                  </h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Hourly Rate</span>
                      <span className="font-bold text-primary">
                        ${mockUser.hourlyRate}/hr
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Response Time</span>
                      <span className="font-medium text-card-foreground">
                        {mockUser.responseTime}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Languages</span>
                      <span className="font-medium text-card-foreground">
                        {mockUser.languages.join(", ")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Earnings */}
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="text-xl font-semibold text-card-foreground mb-4">
                    Earnings
                  </h2>
                  <div className="space-y-4">
                    <div className="bg-primary/10 rounded-xl p-4">
                      <p className="text-muted-foreground text-sm">This Month</p>
                      <p className="text-3xl font-bold text-primary mt-1">$4,250</p>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Total Earned</span>
                      <span className="font-bold text-card-foreground">$45,680</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Pending</span>
                      <span className="font-bold text-card-foreground">$1,200</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="max-w-2xl">
              <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
                <h2 className="text-xl font-semibold text-card-foreground">
                  Account Settings
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      defaultValue={mockUser.name}
                      className="w-full h-12 px-4 bg-secondary border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      defaultValue={mockUser.email}
                      className="w-full h-12 px-4 bg-secondary border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Professional Title
                    </label>
                    <input
                      type="text"
                      defaultValue={mockUser.role}
                      className="w-full h-12 px-4 bg-secondary border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Bio
                    </label>
                    <textarea
                      defaultValue={mockUser.bio}
                      rows={4}
                      className="w-full px-4 py-3 bg-secondary border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                    />
                  </div>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="max-w-2xl">
              <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
                <h2 className="text-xl font-semibold text-card-foreground">
                  Notification Preferences
                </h2>
                <div className="space-y-4">
                  {[
                    { label: "Email notifications", description: "Receive email updates about your account" },
                    { label: "Project updates", description: "Get notified when projects are updated" },
                    { label: "New messages", description: "Receive notifications for new messages" },
                    { label: "Marketing emails", description: "Receive promotional content and offers" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between p-4 bg-secondary/30 rounded-xl">
                      <div>
                        <p className="font-medium text-card-foreground">{item.label}</p>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                      <button className="w-12 h-6 bg-primary rounded-full relative">
                        <span className="absolute right-1 top-1 w-4 h-4 bg-primary-foreground rounded-full" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="max-w-2xl">
              <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
                <h2 className="text-xl font-semibold text-card-foreground">
                  Security Settings
                </h2>
                <div className="space-y-4">
                  <div className="p-4 bg-secondary/30 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-card-foreground">Password</p>
                      <Button variant="outline" size="sm">Change</Button>
                    </div>
                    <p className="text-sm text-muted-foreground">Last changed 3 months ago</p>
                  </div>
                  <div className="p-4 bg-secondary/30 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-card-foreground">Two-Factor Authentication</p>
                      <Button variant="outline" size="sm">Enable</Button>
                    </div>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                  </div>
                  <div className="p-4 bg-secondary/30 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-card-foreground">Active Sessions</p>
                      <Button variant="outline" size="sm">Manage</Button>
                    </div>
                    <p className="text-sm text-muted-foreground">2 active sessions</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "billing" && (
            <div className="max-w-2xl">
              <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
                <h2 className="text-xl font-semibold text-card-foreground">
                  Billing & Payments
                </h2>
                <div className="space-y-4">
                  <div className="p-4 bg-secondary/30 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <CreditCard className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-card-foreground">Visa ending in 4242</p>
                          <p className="text-sm text-muted-foreground">Expires 12/25</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Edit</Button>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full">Add Payment Method</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
