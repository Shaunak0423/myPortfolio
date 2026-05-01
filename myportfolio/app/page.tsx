"use client";
import { motion } from "framer-motion";
import Hero from "../Components/Hero";
import About from "@/Components/About";
import Projects from "@/Components/Projects";
import Contact from "@/Components/Contact";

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
