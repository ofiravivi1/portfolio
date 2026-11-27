import React from "react";
import "./Footer.scss";
import { socialIcons, socialLinks } from "../../../Data";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{
        opacity: 1,
      }}
      transition={{ duration: 1.5 }}
      className="footer"
    >
      <div className="copyright">
        <p>
          Copyright&copy;{new Date().getFullYear()} All rights reserved. Made by{" "}
          <span>Ofir Avivi</span>
        </p>
      </div>
      <div className="followMe">
        <h4>Follow Me</h4>
        <div className="stick"></div>
        <div className="social_icons">
          {socialIcons.map((socialIcon, index) => {
            return (
              <a
                href={socialLinks[index]}
                key={index}
              >
                {socialIcon}
              </a>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default Footer;
