"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { services, freelancers } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
  Star,
  Clock,
  RefreshCw,
  CheckCircle,
  MessageSquare,
  ArrowLeft,
  Heart,
  Share2,
} from "lucide-react";

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const service = services.find((s) => s.id === parseInt(id));

  if (!service) {
    notFound();
  }

  const freelancer = freelancers.find((f) => f.id === service.freelancerId);

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Service Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Hero Image */}
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full aspect-video object-cover"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  <button className="p-2 bg-card/80 backdrop-blur-sm rounded-lg hover:bg-card transition-colors">
                    <Heart className="w-5 h-5 text-card-foreground" />
                  </button>
                  <button className="p-2 bg-card/80 backdrop-blur-sm rounded-lg hover:bg-card transition-colors">
                    <Share2 className="w-5 h-5 text-card-foreground" />
                  </button>
                </div>
              </div>

              {/* Title & Rating */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                    {service.category}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
                  {service.title}
                </h1>
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    <span className="font-medium text-foreground">{service.rating}</span>
                    <span>({service.reviews} reviews)</span>
                  </div>
                  <span>•</span>
                  <span>{service.reviews * 3} orders in queue</span>
                </div>
              </div>

              {/* Description */}
              <section className="bg-card border border-border rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-card-foreground mb-4">About This Service</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {service.description}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  I provide high-quality, professional services tailored to your specific needs. 
                  With years of experience in {service.category.toLowerCase()}, I ensure that every 
                  project is completed to the highest standards. My approach focuses on clear 
                  communication, timely delivery, and exceeding client expectations.
                </p>
              </section>

              {/* What&apos;s Included */}
              <section className="bg-card border border-border rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-card-foreground mb-4">What&apos;s Included</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    "Source file delivery",
                    "Commercial use license",
                    "High resolution output",
                    "Multiple revisions",
                    "Fast turnaround",
                    "24/7 support",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Tags */}
              <section className="bg-card border border-border rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-card-foreground mb-4">Tags</h2>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-secondary text-secondary-foreground rounded-xl font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </section>

              {/* Reviews */}
              <section className="bg-card border border-border rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-card-foreground mb-4">
                  Reviews ({service.reviews})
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
                        <div className="flex-1">
                          <p className="font-medium text-card-foreground">Happy Client {i}</p>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, j) => (
                              <Star
                                key={j}
                                className="w-3 h-3 text-yellow-500 fill-yellow-500"
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-muted-foreground">2 weeks ago</span>
                      </div>
                      <p className="text-muted-foreground">
                        Absolutely fantastic service! The quality exceeded my expectations and 
                        the delivery was faster than promised. Will definitely work with them again.
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column - Pricing & Freelancer */}
            <div className="lg:col-span-1 space-y-6">
              {/* Pricing Card */}
              <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-muted-foreground">Starting at</p>
                    <p className="text-4xl font-bold text-primary">${service.price}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <Clock className="w-5 h-5" />
                    <span>{service.deliveryTime} delivery</span>
                  </div>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <RefreshCw className="w-5 h-5" />
                    <span>Unlimited revisions</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 text-lg">
                    Order Now
                  </Button>
                  <Link href="/chat">
                    <Button variant="outline" className="w-full h-12 gap-2">
                      <MessageSquare className="w-5 h-5" />
                      Contact Seller
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Freelancer Card */}
              {freelancer && (
                <Link
                  href={`/freelancers/${freelancer.id}`}
                  className="block bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={freelancer.avatar}
                      alt={freelancer.name}
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                    <div>
                      <h3 className="font-semibold text-card-foreground">{freelancer.name}</h3>
                      <p className="text-sm text-primary">{freelancer.role}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium text-card-foreground">
                          {freelancer.rating}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          ({freelancer.reviews})
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {freelancer.bio}
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-secondary/50 rounded-xl p-3 text-center">
                      <p className="text-lg font-bold text-foreground">
                        {freelancer.completedProjects}
                      </p>
                      <p className="text-xs text-muted-foreground">Projects</p>
                    </div>
                    <div className="bg-secondary/50 rounded-xl p-3 text-center">
                      <p className="text-lg font-bold text-foreground">{freelancer.responseTime}</p>
                      <p className="text-xs text-muted-foreground">Response</p>
                    </div>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
