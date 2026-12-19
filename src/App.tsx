import { Boot, Footer, Sky, Header, Palette, ScrollTop } from "./components/Chrome";
import { Hero } from "./components/Hero";
import { About, Blog, Skills, Work } from "./components/Sections";
import { Music } from "./components/Music";
import { Contact } from "./components/Contact";

export default function App() {
  return (
    <>
      <Boot />
      <Sky />
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Skills />
        <Blog />
        <Music />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
      <Palette />
    </>
  );
}
