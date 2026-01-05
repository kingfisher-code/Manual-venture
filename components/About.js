"use client";
import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { FaGraduationCap } from "react-icons/fa6";
import { SiLanguagetool } from "react-icons/si";
import { GoProjectSymlink } from "react-icons/go";
import { VscVscode } from "react-icons/vsc";
const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id="about"
      className="mt-5    px-[12%] py-10 scroll-mt-20"
    >
      <motion.h4
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-center italic text-orange-400 mb-2 text-lg font-Inter, sans-serif"
      >
        Introduction
      </motion.h4>
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-center italic text-orange-400 text-5xl font-Inter, sans-serif"
      >
        About us
      </motion.h2>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex w-full flex-col lg:flex-row items-center gap-20 my-10"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-100 sm:w-120 sm:h-screen rounded-3xl max-w-none"
        >
          <Image
            src="/base.jpg"
            alt=""
            width={350}
            height={350}
            className="w-full sm:h-screen rounded-3xl"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex-1 sm:w-200"
        >
          <p className="mb-10 max-w-2xl font-Inter, sans-serif">
            We are a dedicated construction and building materials company
            committed to delivering quality, durability, and excellence in every
            project we handle. With years of hands-on experience in the
            construction industry, we have built a strong reputation for
            reliability, integrity, and customer satisfaction. Our business
            specializes in the supply of high-quality building materials and the
            execution of construction projects ranging from residential to
            commercial developments. We understand that strong structures begin
            with the right materials and skilled workmanship, which is why we
            carefully source our products and work with experienced
            professionals to meet industry standards. At the heart of our
            operations is a passion for building lasting value. We believe in
            honest service, timely delivery, and solutions tailored to meet our
            clients’ specific needs. Whether you are constructing a new
            building, renovating an existing structure, or sourcing dependable
            materials, we are your trusted partner from start to finish. Our
            goal is simple: to help our clients build with confidence.
          </p>

          <motion.ul
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl"
          >
            <motion.li
              whileInView={{ scale: 1.05 }}
              className="border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-gray-300 hover:-translate-y-1 duration-500 "
            >
              <SiLanguagetool className="w-7 mt-3" />
              <h3 className="my-4 font-semibold">Timber/Wood</h3>
              <p className="text-gray-500 text-sm">
                We deal on planks and all types of Timber in their sizes
              </p>
            </motion.li>
            <motion.li
              whileInView={{ scale: 1.05 }}
              className="border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-gray-300 hover:-translate-y-1 duration-500"
            >
              <FaGraduationCap className="w-7 mt-3" />
              <h3 className="my-4 font-semibold">Roffing Sheets</h3>
              <p className="text-gray-500 text-sm">
                All types of zinc including eve-angles etc
              </p>
            </motion.li>
            <motion.li
              whileInView={{ scale: 1.05 }}
              className="border-[0.5px]  border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-gray-300 hover:-translate-y-1 duration-500"
            >
              <GoProjectSymlink className="w-7 mt-3" />
              <h3 className="my-4 font-semibold">Iron/steels</h3>
              <p className="text-gray-500 text-sm">
                In their diversities of sizes and strength
              </p>
            </motion.li>
          </motion.ul>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default About;
