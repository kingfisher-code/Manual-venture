import React from "react";
import Image from "next/image";

const Contact = () => {
  return (
    <div
      id="contact"
      className="grid grid-cols-1 md:grid-cols-3 bg-slate-900 p-5  gap-20"
    >
      <div className="p-10 gap-10 ">
        <Image
          src="/logo.jpeg"
          alt=""
          width={100}
          height={100}
          className="rounded-full w-30 h-30 mr-2 mt-5"
        />
        <h3 className=" text-shadow-lg/30 font-serif text-white mt-5 mb-6">
          MANUAL VENTURE
        </h3>
        <a
          href="#contact"
          className="    text-white font-serif  mt-6 border-3 border-dashed border-amber-700 rounded-full hover:bg-amber-700 item-center px-8 py-3"
        >
          Contact us
        </a>
      </div>
      <div className="p-10 ml-2 md:ml-40 ">
        <div className="mb-10">
          <h2 className="text-white text-2xl mt-5  mb-5 font-serif">
            Get In Touch
          </h2>
          <h2 className="border-t-2 text-white px-2"></h2>
        </div>

        <p className="text-white font-serif mb-5">
          Maitama II, Mpape Abuja Nigeria, opposite Okada junction katampe 1
        </p>
        <h2 className="text-white font-serif mb-3">Phone Number :</h2>
        <ul className="inline text-white">
          <l1>08039240153</l1>
        </ul>
        <p className="text-white">09024340569</p>
      </div>
    </div>
  );
};

export default Contact;
