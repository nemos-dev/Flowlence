"use client";

import { useRef } from "react";
import Link from "next/link";
import { freelancers } from "@/lib/data";
import { Star, MapPin, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function TopFreelancers() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Top Freelancers
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              Work with the best talent in the industry. Vetted professionals ready to help.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 bg-secondary border border-border rounded-xl flex items-center justify-center hover:bg-primary/10 hover:border-primary/50 transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 bg-secondary border border-border rounded-xl flex items-center justify-center hover:bg-primary/10 hover:border-primary/50 transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>

        {/* Freelancers Horizontal Scroll */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-4 scroll-smooth-x -mx-4 px-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {freelancers.map((freelancer) => (
            <Link
              key={freelancer.id}
              href={`/freelancers/${freelancer.id}`}
              className="group flex-shrink-0 w-72 bg-card border border-border rounded-2xl p-6 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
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
                  <span className="text-xs font-medium text-card-foreground">{freelancer.rating}</span>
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
                  <p className="text-lg font-bold text-foreground">{freelancer.completedProjects}</p>
                  <p className="text-xs text-muted-foreground">Projects</p>
                </div>
                <div className="bg-secondary/50 rounded-xl p-3 text-center">
                  <p className="text-lg font-bold text-foreground">{freelancer.reviews}</p>
                  <p className="text-xs text-muted-foreground">Reviews</p>
                </div>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-1 mb-4">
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

        {/* View All Link */}
        <div className="text-center mt-8">
          <Link href="/freelancers">
            <Button variant="outline" className="gap-2">
              View All Freelancers
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
