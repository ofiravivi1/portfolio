import {
  FaHtml5,
  FaNodeJs,
  FaReact,
  FaPython,
  FaLinux,
  FaPhoneAlt,
  FaUser,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaPhone,
  FaSitemap,
} from "react-icons/fa";
import { SiC, SiCplusplus, SiMysql, SiVisualstudiocode, SiJavascript } from "react-icons/si";
import clientServerImg from "./assets/clientserver.jpg";
import machineLearningImg from "./assets/machinelearning.jpg";

// ---- Personal details (edit here) ----
export const profile = {
  name: "Ofir Avivi",
  phone: "+972-54371737",
  email: "ofiravivi1@gmail.com",
  location: "Ness Ziona, Israel",
};

// Order matches socialIcons below: GitHub, LinkedIn, Instagram, Phone.
// Replace the "#" placeholders with your profile URLs.
export const socialLinks = [
  "#",
  "#",
  "#",
  `tel:${profile.phone.replace(/-/g, "")}`,
];

// EmailJS config for the contact form. Leave empty to fall back to opening
// the visitor's mail client (mailto) addressed to profile.email.
export const emailjsConfig = {
  serviceId: "",
  templateId: "",
  publicKey: "",
};

export const navLinks = ["home", "about", "skills", "portfolio", "contact"];

export const socialIcons = [
  <FaGithub />,
  <FaLinkedin />,
  <FaInstagram />,
  <FaPhone />,
];

export const bios = [
  {
    id: 1,
    icon: <FaUser />,
    key: "Name",
    value: profile.name,
  },
  {
    id: 2,
    icon: <FaPhoneAlt />,
    key: "Phone",
    value: profile.phone,
  },
  {
    id: 3,
    icon: <FaPaperPlane />,
    key: "Email",
    value: profile.email,
  },
];

export const icons = [
  <FaHtml5 title="HTML5" />,
  <SiJavascript title="JavaScript" />,
  <FaReact title="React" />,
  <FaNodeJs title="Node.js" />,
  <FaPython title="Python" />,
  <SiC title="C" />,
  <SiCplusplus title="C++" />,
  <SiMysql title="MySQL" />,
  <FaLinux title="Linux" />,
  <FaGithub title="GitHub" />,
  <SiVisualstudiocode title="VS Code" />,
  <FaSitemap title="Data Structures" />,
];

export const educations = [
  {
    id: 1,
    year: "2024 - 2027",
    position: "B.Sc. Computer Science Student",
    company: "Holon Institute of Technology (HIT)",
  },
  {
    id: 2,
    year: "2018 - 2021",
    position: "High School Diploma with Honors",
    company: "Ben Gurion High School, Ness Ziona",
  },
];

export const finishes = [
  {
    id: 1,
    number: "6+",
    itemName: "Projects",
  },
  {
    id: 2,
    number: "12+",
    itemName: "Technologies",
  },
  {
    id: 3,
    number: "2027",
    itemName: "B.Sc. Graduation",
  },
];

// comingSoon: true shows the "COMING SOON" hover layer (like the original site).
export const workImages = [
  {
    id: 1,
    img: clientServerImg,
    name: "project 1",
    category: "academic",
    links: { github: "", demo: "" },
    title: "Client-Server Network",
    description:
      "TCP-based network communication between five servers and five clients, with real-time bidirectional messaging and simulated application-layer traffic.",
    video: "",
    role: "Developer",
    roleInfo:
      "Implemented the servers and clients, the CSV message file, Wireshark traffic capture and analysis, and a final report describing the system design and results.",
    technologies: { client: ["TCP Sockets, ", "Wireshark, ", "CSV"] },
  },
  {
    id: 2,
    img: machineLearningImg,
    name: "project 2",
    category: "academic",
    links: { github: "", demo: "" },
    title: "Machine Learning Project",
    description: "An academic machine learning project.",
    video: "",
    role: "Developer",
    roleInfo: "Project details coming soon.",
    technologies: { client: ["Python"] },
  },
  {
    id: 3,
    img: machineLearningImg,
    name: "project 3",
    category: "website",
    comingSoon: true,
  },
  {
    id: 4,
    img: machineLearningImg,
    name: "project 4",
    category: "website",
    comingSoon: true,
  },
  {
    id: 5,
    img: machineLearningImg,
    name: "project 5",
    category: "app",
    comingSoon: true,
  },
  {
    id: 6,
    img: machineLearningImg,
    name: "project 6",
    category: "app",
    comingSoon: true,
  },
];

export const workNavs = ["All", "App", "Website", "Academic"];

export const contacts = [
  {
    id: 1,
    icon: <FaMapMarkerAlt />,
    infoText: profile.location,
  },
  {
    id: 2,
    icon: <FaPaperPlane />,
    infoText: profile.email,
  },
  {
    id: 3,
    icon: <FaPhoneAlt />,
    infoText: profile.phone,
  },
];
