import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { ClientWork } from "@/components/ClientWork";
import { LiveProjects } from "@/components/LiveProjects";
import { ProjectFollow } from "@/components/ProjectFollow";
import { ScrollReveals } from "@/components/ScrollReveals";
import { MotionInteractions } from "@/components/MotionInteractions";
import { WhyMe } from "@/components/WhyMe";
import { TechStack } from "@/components/TechStack";
import { Reviews } from "@/components/Reviews";
import { Footer } from "@/components/Footer";
import { EntrySplash } from "@/components/EntrySplash";

export default function HomePage() {
  return <><EntrySplash /><Header /><ScrollReveals /><MotionInteractions /><main><Hero /><Services /><ClientWork /><LiveProjects /><ProjectFollow /><WhyMe /><TechStack /><Reviews /></main><Footer /></>;
}
