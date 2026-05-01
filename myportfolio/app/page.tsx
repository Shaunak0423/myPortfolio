"use client";
import { motion } from "framer-motion";
import Hero from "../Components/hero";
import About from "../Components/about";
import Projects from "../Components/projects";
import Contact from "../Components/contact";

export default function Home() {
  return (
    <>
    <Hero/>
    <About/>
    <Projects/>
    <Contact/>
    </>
  );
}
