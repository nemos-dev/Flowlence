"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { freelancers } from "@/lib/data";
import { Search, Star, MapPin, Briefcase } from "lucide-react";

export default function FreelancersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"rating" | "projects" | "rate">("rating");

  const filteredFreelancers = useMemo(() => {
    const filtered = freelancers.filter((freelancer) => {
      const matchesSearch =
        freelancer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        freelancer.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        freelancer.skills.some((skill) =>
          skill.toLowerCase().includes(searchQuery.toLowerCase())
        );
      return matchesSearch;
    });

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.rating - a.rating;
        case "projects":
          return b.completedProjects - a.completedProjects;
        case "rate":
          return a.hourlyRate - b.hourlyRate;
        default:
          return 0;
      }
    });
  }, [searchQuery, sortBy]);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Find Freelancers
            </h1>
            <p className="text-muted-foreground text-lg">
              Connect with talented professionals ready to bring your projects to life.
            </p>
          </div>

          {/* Search & Sort */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name, role, or skill..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 bg-secondary/50 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="h-12 px-4 bg-secondary/50 border border-border rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="rating">Sort by Rating</option>
              <option value="projects">Sort by Projects</option>
              <option value="rate">Sort by Rate (Low to High)</option>
            </select>
          </div>

          <p className="text-muted-foreground mb-6">
            {filteredFreelancers.length} freelancers found
          </p>

          {/* Freelancers Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredFreelancers.map((freelancer) => (
              <Link
                key={freelancer.id}
                href={`/freelancers/${freelancer.id}`}
                className="group bg-card border border-border rounded-2xl p-6 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >
                {/* Avatar & Rating */}
                <div className="relative mb-4">
                  <img
                    src={freelancer.avatar}
                    alt={freelancer.name}
                    className="w-20 h-20 rounded-2xl object-cover mx-auto ring-4 ring-secondary group-hover:ring-primary/30 transition-all"
                  />
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-card border border-border px-2 py-1 rounded-full">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-medium text-card-foreground">
                      {freelancer.rating}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="text-center mb-4">
                  <h3 className="font-semibold text-card-foreground group-hover:text-primary transition-colors">
                    {freelancer.name}
                  </h3>
                  <p className="text-sm text-primary font-medium">{freelancer.role}</p>
                  <div className="flex items-center justify-center gap-1 mt-2 text-muted-foreground text-sm">
                    <MapPin className="w-3 h-3" />
                    {freelancer.location}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-secondary/50 rounded-xl p-3 text-center">
                    <p className="text-lg font-bold text-foreground">
                      {freelancer.completedProjects}
                    </p>
                    <p className="text-xs text-muted-foreground">Projects</p>
                  </div>
                  <div className="bg-secondary/50 rounded-xl p-3 text-center">
                    <p className="text-lg font-bold text-foreground">{freelancer.reviews}</p>
                    <p className="text-xs text-muted-foreground">Reviews</p>
                  </div>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap justify-center gap-1 mb-4">
                  {freelancer.skills.slice(0, 3).map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Rate */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <p className="text-muted-foreground text-sm">Hourly rate</p>
                  <p className="text-lg font-bold text-primary">${freelancer.hourlyRate}/hr</p>
                </div>
              </Link>
            ))}
          </div>

          {filteredFreelancers.length === 0 && (
            <div className="text-center py-12">
              <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground text-lg">
                No freelancers found matching your search.
              </p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </main>
  );
}
