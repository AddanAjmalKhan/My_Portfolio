import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { SkillsSection } from "@/components/skills-section";
import { ProjectsSection } from "@/components/projects-section"; // Re-added projects section
import { ExperienceSection } from "@/components/experience-section";
import { EducationSection } from "@/components/education-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

const skills = {
  "Frontend": ["React.js", "Next.js", "Tailwind CSS", "TypeScript", "JavaScript(ES6+)", "CSS3", "HTML5"],
  "Backend & Database": ["Node.js", "Firebase", "MySQL", "MongoDB", "Supabase"],
  "Tools": ["VS Code", "GitHub", "Figma", "Canva", "Jira", "Trello"]
};

const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Engineering and Technology", 
    years: "Oct '21 — Jul '25",
    location: "Abbottabad, Pakistan",
    status: "Completed",
    description: "Strong foundation in computer science principles and practical web development skills with a focus on full-stack technologies."
  }
];

const experience = [
  {
    role: "GoHighLevel Funnel & Automation Specialist",
    company: "SMMARTLY",
    years: "Oct '25 — Present",
    location: "Remote",
    description: [
      "Design and optimize GoHighLevel funnels, automations, and CRM workflows to enhance client lead generation and conversions",
      "Create visually engaging and responsive funnel pages aligned with each brand’s marketing strategy",
      "Integrate automation sequences and workflows to streamline marketing operations and improve campaign performance"
    ]
  },
  {
    role: "Junior Web Developer",
    company: "Section Soft (PSEB)",
    years: "Sep '25 — Mar '26",
    location: "Abbottabad, Pakistan",
    description: [
      "Worked on multiple real world web applications including Blood donation platform",
      "Designed UI/UX in Figma and built responsive frontends using React.js & Next.js",
      "Integrated Firebase for authentication and real-time data handling"
    ]
  },
  {
    role: "Frontend Developer (React) - Intern",
    company: "Hoop",
    years: "Jul '25 — Aug '25",
    location: "Remote",
    description: [
      "Built responsive and engaging UIs using modern design principles, including parallax effects",
      "Developed React-based applications, applying component architecture and state management",
      "Delivered frontend solutions for an e-commerce platform and a dynamic company website"
    ]
  }
];

const contact = {
  name: "Addan Ajmal Khan",
  email: "addenajmalkhanpk@gmail.com",
  phone: "+92 316 5390187",
  location: "Abbottabad, Pakistan",
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection name={contact.name} title="Web Developer | MERN Stack" email={contact.email} phone={contact.phone} />
        <AboutSection />
        <SkillsSection skills={skills} />
        <ProjectsSection />
        <ExperienceSection experience={experience} />
        <EducationSection education={education} />
        <ContactSection contact={contact} />
      </main>
      <Footer />
    </div>
  );
}
