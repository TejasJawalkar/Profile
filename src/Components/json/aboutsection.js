import images from "./exports";
import experiences from "./Experience";
import { calculateExperience } from "../utils/experienceCalculator";

export const Educations = [
  {
    id: 1,
    Degree: "Masters of Computer Application",
    University: "Punyashlok Ahilyadevi Holkar Solapur University",
    From: "2019",
    To: "2022",
    Completed: true,
  },
  {
    id: 2,
    Degree: "Bachelors of Computer Application",
    University: "Punyashlok Ahilyadevi Holkar Solapur University",
    From: "2016",
    To: "2019",
    Completed: true,
  },
];

export const hobbies = [
  {
    id: 1,
    hobbiename: "Playing Outdoor and Indoor Sports",
    image: images.image1,
  },
  {
    id: 2,
    hobbiename: "Learning New Technologies",
    image: images.image2,
  },
  {
    id: 3,
    hobbiename: "Exploring New Tools and Frameworks",
    image: images.image3,
  },
  {
    id: 4,
    hobbiename: "Watching Movies and Web Series",
    image: images.image4,
  },
];

export const SkillsSet = [
  {
    id: 1,
    name: "C#",
    percentage: 75,
    ariavaluenow: "75",
  },
  {
    id: 2,
    name: "ASP.NET / ASP.NET Web API / ASP.NET Core",
    percentage: 85,
    ariavaluenow: "75",
  },
  {
    id: 3,
    name: "Entity Framework",
    percentage: 80,
    ariavaluenow: "75",
  },
  {
    id: 4,
    name: "SQL / PLSQL",
    percentage: 80,
    ariavaluenow: "75",
  },
  {
    id: 5,
    name: "Angular",
    percentage: 75,
    ariavaluenow: "75",
  },
  {
    id: 6,
    name: "TypeScript",
    percentage: 60,
    ariavaluenow: "75",
  },
  {
    id: 7,
    name: "JavaScript",
    percentage: 60,
    ariavaluenow: "75",
  },
  {
    id: 10,
    name: "Design Pattern",
    percentage: 60,
    ariavaluenow: "75",
  },

  {
    id: 9,
    name: "Dependency Injection",
    percentage: 70,
    ariavaluenow: "75",
  },

  {
    id: 11,
    name: "Layered Architecture",
    percentage: 50,
    ariavaluenow: "75",
  },
  {
    id: 12,
    name: "SSRS (Reporting Tools)",
    percentage: 50,
    ariavaluenow: "75",
  },
  {
    id: 8,
    name: "ReactJS",
    percentage: 50,
    ariavaluenow: "50",
  },
];

export const interested = [
  // { id: 1, logo: "logo3", alt: "JavaScript", title: "JavaScript" },
  { id: 1, logo: "logo37", alt: "Python", title: "Python" },
  { id: 2, logo: "logo4", alt: "Bootstrap", title: "Bootstrap" },
  { id: 3, logo: "logo5", alt: "NPM", title: "NPM" },
  { id: 4, logo: "logo6", alt: "ReactJS", title: "ReactJS" },
  { id: 5, logo: "logo7", alt: "NodeJS", title: "NodeJS" },
  { id: 6, logo: "logo8", alt: "React-Bootstrap", title: "React-Bootstrap" },
  { id: 7, logo: "logo9", alt: "GitHub", title: "GitHub" },
  { id: 8, logo: "logo10", alt: "ExpressJS", title: "ExpressJS" },
  {
    id: 9,
    logo: "logo15",
    alt: "Data Structure & Algorithms",
    title: "Data Structure & Algorithms",
  },
  { id: 10, logo: "logo32", alt: "Microsoft Azure", title: "Microsoft Azure" },
  { id: 11, logo: "logo33", alt: "Docker", title: "Docker" },
  { id: 12, logo: "logo31", alt: "Kubernetes", title: "Kubernetes" },
  {
    id: 13,
    logo: "logo30",
    alt: "Microservices",
    title: "Microservices",
  },
  { id: 14, logo: "logo35", alt: "AI Integration", title: "AI Integration" },
  { id: 15, logo: "logo34", alt: "Cloud Computing", title: "Cloud Computing" },
  { id: 16, logo: "logo16", alt: "Kafka", title: "Kafka" },
];

export const certifications = [
  {
    id: 1,
    title: "Git Essential Training (Linkedin)",
    link: "https://www.linkedin.com/learning/certificates/a2da893619431bf2509bfa7190787cb41ea172490dc5b8a2544e069d781e24e5",
  },
  {
    id: 2,
    title: "ASP.NET Core MVC (Linkedin)",
    link: "https://www.linkedin.com/learning/certificates/1c8db6198b8a8d90ead1527aefea77e393a10f42ca3f40bcef4986fa57b707d2",
  },
  {
    id: 3,
    title: "Building Modern Projects with React (Linkedin)",
    link: "https://www.linkedin.com/learning/certificates/4813bf419e6f446cdea6ffaf08bd8b85b719acefe0cfbf60cdec4827b626f246",
  },
];

const totalExperience = calculateExperience(experiences).formatted;

// export const sumarry = `Full Stack .NET Developer with  of professional experience developing and supporting enterprise web applications using C#, .NET Core, ASP.NET Core, Angular, and SQL Server. Experienced in backend development, REST API design, database optimization, application troubleshooting, and full-stack delivery across healthcare and EdTech domains. Strong understanding of OOP, SOLID principles, layered architecture, dependency injection, unit testing, and Agile/SAFe methodologies, with a focus on building scalable and maintainable applications.`;

export const sumarry = `Full Stack .NET Developer with ${totalExperience} of professional experience in developing, maintaining, and supporting enterprise web applications across the Healthcare and EdTech domains. Hands-on experience with C#, ASP.NET, ASP.NET Core, Angular, TypeScript, SQL Server, and RESTful APIs. Strong understanding of SOLID principles, Dependency Injection, and Design Patterns, with practical experience in unit testing, SQL performance tuning, code reviews, application support, and production troubleshooting. Experienced in working with SAFe Agile teams and leveraging GitHub Copilot for AI-assisted development, debugging, and productivity enhancement.`;
