import Architecture from "@/components/Architecture";
import CallToAction from "@/components/CallToAction";
import Hero from "@/components/Hero";
import Marketplace from "@/components/Marketplace";
import Playbooks from "@/components/Playbooks";
import QueenHive from "@/components/QueenHive";
import Stats from "@/components/Stats";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <Hero />
      <Stats />
      <Marketplace />
      <QueenHive />
      <Architecture />
      <Playbooks />
      <CallToAction />
    </main>
  );
}
