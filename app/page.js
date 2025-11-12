import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Vision from "@/components/Vision";
import ProblemSolution from "@/components/ProblemSolution";
import Features from "@/components/Features";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

export default function Home() {
  return (
    <PageTransition>
      {" "}
      <main className="relative flex flex-col bg-[#000000]">
        <Hero />
        <Vision />
        <ProblemSolution />
        <Features />
        <FinalCTA />
      </main>
    </PageTransition>
  );
}
