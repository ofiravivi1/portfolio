import React, { useEffect } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import "./ProjectInfo.scss";
import { AiOutlineRight } from "react-icons/ai";

const ProjectInfo = () => {
  const location = useLocation();
  const workInfo = location.state?.work;
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!workInfo) return <Navigate to="/" replace />;

  return (
    <div className="single-container">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ x: [250, 0], opacity: 1 }}
        className="title"
      >
        <span>My Work</span>
        <h1>{workInfo.title}</h1>
        <p className="title-p">{workInfo.description}</p>
      </motion.div>
      <i onClick={() => navigate("/")}>
        <AiOutlineRight />
      </i>
      <motion.div
        className="card"
        initial={{ opacity: 0 }}
        whileInView={{ x: [-250, 0], opacity: 1 }}
      >
        <div className="right-side">
          <b>{workInfo.role}</b>
          <p>{workInfo.roleInfo}</p>
          <b>Technologies:</b>
          <p>Client: {workInfo.technologies.client}</p>
          {workInfo.technologies.server && (
            <p>Server: {workInfo.technologies.server}</p>
          )}
          <div className="links">
            {workInfo.links.github && (
              <a href={workInfo.links.github} target="_blank" rel="noreferrer">Github</a>
            )}
            {workInfo.links.demo && (
              <a href={workInfo.links.demo} target="_blank" rel="noreferrer">Demo</a>
            )}
          </div>
        </div>
        <div className="left-side">
          {workInfo.video ? (
            <video controls autoPlay>
              <source src={workInfo.video} type="video/mp4" />
            </video>
          ) : (
            <img src={workInfo.img} alt={workInfo.title} />
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectInfo;
