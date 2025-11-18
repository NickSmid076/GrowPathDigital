import dynamic from "next/dynamic";

import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import Solution from "@/components/sections/Solution";
import Engines from "@/components/sections/Engines";
import Metrics from "@/components/sections/Metrics";
import Tools from "@/components/sections/Tools";
import Testimonials from "@/components/sections/Testimonials";
import FinalCTA from "@/components/sections/FinalCTA";
import ContactTeaser from "@/components/sections/ContactTeaser";
import GrowthQuizFallback from "@/components/sections/GrowthQuizFallback";

const GrowthQuiz = dynamic(() => import("@/components/GrowthQuiz"), {
  ssr: false,
  loading: () => <GrowthQuizFallback />,
});

const HomePage = () => (
  <>
    <Hero />
    <Problem />
    <Solution />
    <Engines />
    <GrowthQuiz />
    <Metrics />
    <Tools />
    <Testimonials />
    <FinalCTA />
    <ContactTeaser />
  </>
);

export default HomePage;
