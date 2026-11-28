import React from "react";
import ProjectCard from "./ProjectCard";
import oracleImg from "../../assets/Images/oracle.jpg";
import webDevImg from "../../assets/Images/web-dev.png";
import databaseImg from "../../assets/Images/Database.jpg";

const Projects = () => {
  return (
    <div id="Projects" className="p-10 md:p-24 text-white">
      <h1 className="text-2xl md:text-4xl text-white font-bold">Projects</h1>
      <div className="py-12 px-8 flex flex-wrap gap-5">
        <ProjectCard
          title="Oracle APEX"
          main="Explore Oracle APEX, a low-code AI platform by Oracle, trusted for building secure and scalable web and mobile applications."
          image={oracleImg}
        />
        <ProjectCard
          title="Web Development"
          main="Full-Stack Development: Combines both front-end and back-end work to build complete applications end-to-end."
          image={webDevImg}
        />
        <ProjectCard
          title="Database"
          main="It is typically accessed and controlled through a database management system (DBMS), which handles security, consistency, backups, and queries"
          image={databaseImg}
        />
      </div>
    </div>
  );
};

export default Projects;
