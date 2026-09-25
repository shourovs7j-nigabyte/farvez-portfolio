import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { ClientWork } from "@/components/ClientWork";
import { LiveProjects } from "@/components/LiveProjects";
import { Automation } from "@/components/Automation";
import { WhyMe } from "@/components/WhyMe";
import { TechStack } from "@/components/TechStack";
import { Reviews } from "@/components/Reviews";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return <><Header /><main><Hero /><Services /><ClientWork /><LiveProjects /><Automation /><WhyMe /><TechStack /><Reviews /></main><Footer /></>;
}
