"use client";

import Link from "next/link";
import { services } from "@/lib/data";
import { Star, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ServicesGrid() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Popular Services
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              Discover top-rated services from our talented community of freelancers.
            </p>
          </div>
          <Link href="/services">
            <Button variant="outline" className="gap-2">
              Browse All
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.id}`}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-medium rounded-full">
                    {service.category}
                  </span>
                  <span className="flex items-center gap-1 text-foreground text-sm font-medium bg-card/80 backdrop-blur-sm px-2 py-1 rounded-lg">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    {service.rating}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Freelancer info */}
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={service.freelancerAvatar}
                    alt={service.freelancerName}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="text-sm text-muted-foreground">
                    {service.freelancerName}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {service.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-1 text-muted-foreground text-sm">
                    <Clock className="w-4 h-4" />
                    {service.deliveryTime}
                  </div>
                  <p className="text-lg font-bold text-foreground">
                    From <span className="text-primary">${service.price}</span>
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
