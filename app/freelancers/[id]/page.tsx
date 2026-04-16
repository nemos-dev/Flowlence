"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { freelancers, services } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Star,
  MapPin,
  Clock,
  Calendar,
  Globe,
  MessageSquare,
  Briefcase,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";

export default function FreelancerProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const freelancer = freelancers.find((f) => f.id === parseInt(id));

  if (!freelancer) {
    notFound();
  }

  const freelancerServices = services.filter(
    (s) => s.freelancerId === freelancer.id
  );

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <Link
            href="/freelancers"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Freelancers
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Profile Info */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
                {/* Avatar */}
                <div className="text-center mb-6">
                  <img
                    src={freelancer.avatar}
                    alt={freelancer.name}
                    className="w-32 h-32 rounded-2xl object-cover mx-auto ring-4 ring-primary/20"
                  />
                  <h1 className="text-2xl font-bold text-card-foreground mt-4">
                    {freelancer.name}
                  </h1>
                  <p className="text-primary font-medium">{freelancer.role}</p>
                  <div className="flex items-center justify-center gap-1 mt-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {freelancer.location}
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center justify-center gap-2 mb-6">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  <span className="text-lg font-bold text-card-foreground">
                    {freelancer.rating}
                  </span>
                  <span className="text-muted-foreground">
                    ({freelancer.reviews} reviews)
                  </span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-secondary/50 rounded-xl p-4 text-center">
                    <Briefcase className="w-5 h-5 text-primary mx-auto mb-2" />
                    <p className="text-xl font-bold text-foreground">
                      {freelancer.completedProjects}
                    </p>
                    <p className="text-xs text-muted-foreground">Projects Done</p>
                  </div>
                  <div className="bg-secondary/50 rounded-xl p-4 text-center">
                    <CheckCircle className="w-5 h-5 text-primary mx-auto mb-2" />
                    <p className="text-xl font-bold text-foreground">{freelancer.reviews}</p>
                    <p className="text-xs text-muted-foreground">Total Reviews</p>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>Response time: {freelancer.responseTime}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Member since {freelancer.memberSince}</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Globe className="w-4 h-4" />
                    <span>{freelancer.languages.join(", ")}</span>
                  </div>
                </div>

                {/* Hourly Rate */}
                <div className="bg-primary/10 rounded-xl p-4 mb-6 text-center">
                  <p className="text-muted-foreground mb-1">Hourly Rate</p>
                  <p className="text-3xl font-bold text-primary">
                    ${freelancer.hourlyRate}
                    <span className="text-lg text-muted-foreground">/hr</span>
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                  <Link href="/chat" className="block">
                    <Button className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                      <MessageSquare className="w-4 h-4" />
                      Contact Me
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full">
                    Hire Now
                  </Button>
                </div>
              </div>
            </div>

            {/* Right Column - Details */}
            <div className="lg:col-span-2 space-y-8">
              {/* About */}
              <section className="bg-card border border-border rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-card-foreground mb-4">About</h2>
                <p className="text-muted-foreground leading-relaxed">{freelancer.bio}</p>
              </section>

              {/* Skills */}
              <section className="bg-card border border-border rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-card-foreground mb-4">Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {freelancer.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-secondary text-secondary-foreground rounded-xl font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              {/* Services */}
              {freelancerServices.length > 0 && (
                <section className="bg-card border border-border rounded-2xl p-6">
                  <h2 className="text-xl font-semibold text-card-foreground mb-4">
                    Services
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {freelancerServices.map((service) => (
                      <Link
                        key={service.id}
                        href={`/services/${service.id}`}
                        className="group bg-secondary/30 border border-border rounded-xl overflow-hidden hover:border-primary/50 transition-colors"
                      >
                        <img
                          src={service.image}
                          alt={service.title}
                          className="w-full h-32 object-cover"
                        />
                        <div className="p-4">
                          <h3 className="font-medium text-card-foreground group-hover:text-primary transition-colors line-clamp-1">
                            {service.title}
                          </h3>
                          <div className="flex items-center justify-between mt-2">
                            <span className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                              {service.rating}
                            </span>
                            <span className="font-bold text-primary">
                              ${service.price}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              {/* Reviews */}
              <section className="bg-card border border-border rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-card-foreground mb-4">
                  Recent Reviews
                </h2>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="border-b border-border last:border-0 pb-4 last:pb-0">
                      <div className="flex items-center gap-3 mb-2">
                        <img
                          src={`https://images.unsplash.com/photo-${
                            1500000000000 + i * 10000000000
                          }?w=40&h=40&fit=crop&crop=face`}
                          alt="Reviewer"
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-medium text-card-foreground">Client {i}</p>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, j) => (
                              <Star
                                key={j}
                                className="w-3 h-3 text-yellow-500 fill-yellow-500"
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-muted-foreground">
                        Excellent work! Delivered on time and exceeded expectations.
                        Highly recommended for anyone looking for quality results.
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
