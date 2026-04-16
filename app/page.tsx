import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Categories } from "@/components/categories";
import { ServicesGrid } from "@/components/services-grid";
import { TopFreelancers } from "@/components/top-freelancers";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Categories />
      <ServicesGrid />
      <TopFreelancers />
      <Footer />
    </main>
  );
}
