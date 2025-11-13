import Hero from "@/app/components/Hero";
import Blogs from "@/app/components/Blogs";
import Projects from "@/app/components/Projects";
import Newsletter from "@/app/components/Newsletter";

export default function Home() {
  return (
    <main>
      <Hero />
      <Blogs />
      <Projects />
      <Newsletter />
    </main>
  );
}
