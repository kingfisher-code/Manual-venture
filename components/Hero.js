"use client";
import React from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaDownload } from "react-icons/fa";
import { IoHandRightSharp } from "react-icons/io5";

const Hero = () => {
  return (
    <div
      id="top"
      className="w-10/11 max-w-3xl mt-6  text-center mx-auto h-screen  flex flex-col items-center justify-center gap-4 font-serif "
    >
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      >
        <Image
          src="/logo.jpeg"
          alt=""
          width={120}
          height={120}
          className="rounded-full w-16 h-16"
        />
      </motion.div>
      <motion.h3
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex items-end font-extrabold gap-2 text-2xl md:text-2xl mb-3 font-Inter, sans-serif"
      >
        Hello! welcome to manual venture
        <IoHandRightSharp className="w-6" />
      </motion.h3>
      <motion.h1
        initial={{ y: -30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-3xl text-gray-200 sm:text-6xl lg:text-(66px) font-Inter, sans-serif"
      >
        A Building and Construction materials Dealer based in nigeria.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="max-w-2xl mx-auto   text-orange-500 font-serif "
      >
        We are a major dealer of building and Construction materials and
        supplies, and we have our head office at abuja the capital city of
        nigeria. We deal on all kinds of building/construction services and
        more.
      </motion.p>
      <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
        <motion.a
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          href="#contact"
          className="px-10 py-3  border border-white rounded-full bg-black text-white flex items-center gap-2"
        >
          Contact us
          <FaArrowRightLong className="w-4" />
        </motion.a>
        {/* <motion.a
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          href="/sample"
          download
          className="px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2"
        >
          My resume
          <FaDownload className="w-4" />
        </motion.a> */}
      </div>
    </div>
  );
};

export default Hero;
