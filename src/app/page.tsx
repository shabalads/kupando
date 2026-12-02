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
      <Header />
      <main>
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
