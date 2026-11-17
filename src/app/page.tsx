import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { ClientWork } from "@/components/ClientWork";
import { LiveProjects } from "@/components/LiveProjects";
import { ProjectFollow } from "@/components/ProjectFollow";
import { ScrollReveals } from "@/components/ScrollReveals";
import { WhyMe } from "@/components/WhyMe";
import { TechStack } from "@/components/TechStack";
import { Reviews } from "@/components/Reviews";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><Header /><ScrollReveals /><main id="main-content"><Hero /><Services /><ClientWork /><LiveProjects /><ProjectFollow /><WhyMe /><TechStack /><Reviews /></main><Footer /></>;
}
