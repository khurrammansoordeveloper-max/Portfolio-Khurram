import React from "react";
import avatarImg from "../../assets/khurram.jpg";
import TextChange from "../TextChange";

const Home = () => {
  return (
    <div className="text-white flex flex-col md:flex-row w-full justify-between items-center p-10 md:p-20">
      <div className="md:w-2/4 md:pt-10">
        <h1 className="text-xl md:text-6xl font-bold flex leading-normal tracking-tighter">
          <TextChange />
        </h1>

        <p className="text-sm md:text-2xl tracking-tight">
          Full Stack Developer | ☕ Java | 🐍 Python | ⚛️ React.js | 🟩 Node.js | 🍃 MongoDB | 🔗 REST APIs | 🌐 Full-Stack Web Development | 💼 Open to work
        </p>

        <div className="flex flex-wrap items-center gap-3 mt-5 md:mt-10">
          <a href="#Footer">
            <button
              type="button"
              className="text-white py-2 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]"
            >
              Contact Me
            </button>
          </a>

          <a
            href="https://khurram-mansoor.blogspot.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button
              type="button"
              className="text-white py-2 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]"
            >
              Download My Resume (CV)
            </button>
          </a>
        </div>
      </div>

      <div className="md:w-2/4 flex justify-center mt-10 md:mt-0">
        <img
          className="w-64 h-64 md:w-96 md:h-96 rounded-full object-cover shadow-lg"
          src={avatarImg}
          alt="Khurram Profile"
        />
      </div>
    </div>
  );
};

export default Home;