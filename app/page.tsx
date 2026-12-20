import Image from "next/image";
import Hero from "./components/Hero";
import Hero1 from "./components/Hero1";
import Hero2 from "./components/Hero2";
import Hero3 from "./components/Hero3";
import Blogs from "./components/Blogs";
import Instagram from "./components/Instagram";
import Footer from "./components/Footer";

export default function Home() {
  return (
   <div>
  
    <Hero/>
    <Hero1/>
    <Hero2/>
    <Hero3/>
    <Blogs/>
    <Instagram/>
    <Footer/>
   </div>
  );
}
