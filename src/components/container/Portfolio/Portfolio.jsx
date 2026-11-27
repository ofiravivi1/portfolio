import React, { useEffect, useState } from "react";
import "./Portfolio.scss";
import { workNavs } from "../../../Data";
import { workImages } from "../../../Data";
import { AiOutlineInfo } from "react-icons/ai";
import { FiGithub, FiEye } from "react-icons/fi";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const hoverProps = {
  whileInView: { scale: 1 },
  whileHover: { scale: [1, 1.1] },
  transition: { duration: 0.3, ease: "easeInOut" },
};

const HoverLayer = ({ work, navigate }) => {
  if (work.comingSoon) return <div className="hoverLayer"> COMING SOON </div>;
  return (
    <div className="hoverLayer">
      {work.links.github && (
        <motion.a href={work.links.github} target="_blank" rel="noreferrer" {...hoverProps}>
          <FiGithub />
        </motion.a>
      )}
      {work.links.demo && (
        <motion.a href={work.links.demo} target="_blank" rel="noreferrer" {...hoverProps}>
          <FiEye />
        </motion.a>
      )}
      <motion.a
        onClick={() => navigate("project-info", { state: { work } })}
        {...hoverProps}
      >
        <AiOutlineInfo />
      </motion.a>
    </div>
  );
};

const Portfolio = () => {
  const [tab, setTab] = useState({ name: "all" });
  const [works, setWorks] = useState([]);
  const [active, setActive] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (tab.name === "all") {
      setWorks(workImages);
    } else {
      const newWork = workImages.filter((workImage) => {
        return workImage.category.toLowerCase() === tab.name;
      });
      setWorks(newWork);
    }
  }, [tab]);

  const activeTab = (e, index) => {
    setTab({ name: e.target.textContent.toLowerCase() });
    setActive(index);
  };

  return (
    <div className="container" id="portfolio">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ y: [-50, 0], opacity: 1 }}
        className="title"
      >
        <span>My Work</span>
        <h1>Awesome Projects</h1>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ y: [-50, 0], opacity: 1 }}
        className="buttons"
      >
        {workNavs.map((workNav, index) => {
          return (
            <button
              onClick={(e) => activeTab(e, index)}
              className={`${active === index ? "active" : ""}`}
              key={index}
            >
              {workNav}
            </button>
          );
        })}
      </motion.div>
      {window.innerWidth <= 600 ? (
        <div className="workImages">
          {works.map((work, index) => {
            return (
              <motion.div
                className="workImage"
                key={work.id}
                initial={{ x: 0, opacity: 0 }}
                whileInView={{
                  x: index % 2 ? [-250, 0] : [250, 0],
                  opacity: 1,
                }}
                transition={{ duration: 1 }}
                exit={{ opacity: 0, y: -50 }}
              >
                <img src={work.img} alt="workImg" />
                <HoverLayer work={work} navigate={navigate} />
              </motion.div>
            );
          })}
        </div>
      ) : (
        <motion.div
          initial={{ x: 0, opacity: 0 }}
          whileInView={{ x: [-250, 0], opacity: 1 }}
          transition={{ duration: 1 }}
          exit={{ opacity: 0, y: -50 }}
          className="workImages"
        >
          {works.map((work) => {
            return (
              <div className="workImage" key={work.id}>
                <img src={work.img} alt="workImg" />
                <HoverLayer work={work} navigate={navigate} />
              </div>
            );
          })}
        </motion.div>
      )}
      <motion.div
        initial={{ x: 0, opacity: 0 }}
        whileInView={{ x: [250, 0], opacity: 1 }}
        transition={{ duration: 1 }}
        className="talk"
      >
        <div className="talk_left">
          <h3>
            So let's talk about <br /> <span>your next projects</span>
          </h3>
        </div>
        <div className="button_wrapper">
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
            className="talk_right"
          >
            <a href="#contact">Contact Me</a>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Portfolio;
