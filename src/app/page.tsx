import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProblemSolution from "@/components/ProblemSolution";
import HowItWorks from "@/components/HowItWorks";
import Calculator from "@/components/Calculator";
import PilotInfo from "@/components/PilotInfo";
import Faq from "@/components/Faq";
import PilotSignup from "@/components/PilotSignup";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#obsah"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
      >
        Přeskočit na obsah
      </a>
      <Header />
      <main id="obsah">
        <Hero />
        <ProblemSolution />
        <HowItWorks />
        <Calculator />
        <PilotInfo />
        <Faq />
        <PilotSignup />
      </main>
      <Footer />
    </>
  );
}
