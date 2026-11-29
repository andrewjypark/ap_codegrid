"use client";

import { ReactLenis } from "lenis/react";

const Projects = () => {
  return (
    <ReactLenis className="projects" options={{ wrapper: undefined }}>
      <div className="projects-container">
        <div className="images">
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH}/img1.jpeg`} alt="" />
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH}/img2.jpeg`} alt="" />
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH}/img3.jpeg`} alt="" />
          <img src={`${process.env.NEXT_PUBLIC_BASE_PATH}/img4.jpeg`} alt="" />
        </div>
      </div>
    </ReactLenis>
  );
};

export default Projects;
