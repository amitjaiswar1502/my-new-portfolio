import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import dynamic from "next/dynamic";

const Projects = dynamic(
  () =>
    import("@/components/sections/Projects").then((mod) => ({
      default: mod.Projects,
    })),
  { loading: () => <div className="min-h-[420px] bg-surface-low" aria-hidden /> },
);

const Skills = dynamic(
  () =>
    import("@/components/sections/Skills").then((mod) => ({
      default: mod.Skills,
    })),
  { loading: () => <div className="min-h-[360px] bg-background" aria-hidden /> },
);

const About = dynamic(
  () =>
    import("@/components/sections/About").then((mod) => ({
      default: mod.About,
    })),
  {
    loading: () => (
      <div className="min-h-[480px] bg-surface-lowest" aria-hidden />
    ),
  },
);

const Contact = dynamic(
  () =>
    import("@/components/sections/Contact").then((mod) => ({
      default: mod.Contact,
    })),
  { loading: () => <div className="min-h-[400px] bg-background" aria-hidden /> },
);

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
