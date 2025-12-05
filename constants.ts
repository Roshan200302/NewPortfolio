import { ExperienceItem, EducationItem, ProjectItem, SkillCategory, AchievementItem } from './types';

export const RESUME_DATA = {
  name: "Roshan Kumar",
  role: "XR Developer/Designer",
  contact: {
    location: "Tamil Nadu, India",
    phone: "(+91) 9003834920",
    email: "roshan200302kumar@gmail.com"
  },
  summary: "Experienced creative professional specializing in XR development, Simulation training and game development. Skilled in leveraging VR and cutting-edge technologies to enhance user experience and elevate target market.",
  experience: [
    {
      company: "Tata Consultancy Services, Chennai",
      role: "XR Developer",
      period: "May 2022 - Present",
      details: [
        "Designing and Developing AR, VR and MR projects",
        "Leading XR and Graphics team",
        "Training 1000+ ILP trainees annually on XR technologies"
      ]
    }
  ] as ExperienceItem[],
  education: [
    {
      institution: "Sastra University, Thanjavur",
      degree: "Master of Computer Application",
      period: "September 2022 - July 2024"
    },
    {
      institution: "SRM University, Chennai",
      degree: "Bachelor’s in Computer Science",
      period: "June 2019 - May 2022"
    }
  ] as EducationItem[],
  skills: [
    { category: "Tools", items: ["Unity", "Unreal Engine", "Photoshop", "Illustrator", "After Effects", "Premiere Pro"] },
    { category: "Core Skills", items: ["Animation", "VFX", "Game Development", "UI Designing", "C#", "Three JS", "Visual Scripting"] }
  ] as SkillCategory[],
  projects: [
    {
      title: "Digital Handloom VR Design Studio",
      description: "A VR Store providing an immersive designing saree and home shopping experience.",
      tools: "Unity Game Engine",
      category: "VR",
      imageUrl: "https://picsum.photos/seed/handloom/600/400"
    },
    {
      title: "Taj Mahal VR",
      description: "An awe-inspiring VR experience of the Taj Mahal in Agra, India, offering realistic, full scale views at various times of the day.",
      tools: "Unreal Engine",
      category: "VR",
      imageUrl: "https://picsum.photos/seed/tajmahal/600/400"
    },
    {
      title: "Velu the Welder",
      description: "Mixed Reality Welding Simulator combining real world welding tools and an engaging user interface to bridge the gap between traditional welding training and the digital age.",
      tools: "Unity Game Engine",
      category: "MR",
      imageUrl: "https://picsum.photos/seed/welder/600/400"
    },
    {
      title: "Car Configurator - AR",
      description: "Allows you to customize and personalize your dream car, offering realistic, full scale view of the car.",
      tools: "Unity AR Core",
      category: "AR",
      imageUrl: "https://picsum.photos/seed/carar/600/400"
    },
    {
      title: "Digital Human Interview Assistant - DHIA",
      description: "AI-powered interview training assistant using a Metahuman character scanned from a real person.",
      tools: "Unreal Engine, Metahuman",
      category: "AI",
      imageUrl: "https://picsum.photos/seed/dhia/600/400"
    },
    {
      title: "Biology Lab Simulator - VR",
      description: "A VR Education app designed to provide an immersive experience of a biology laboratory.",
      tools: "Unity Game Engine",
      category: "VR",
      imageUrl: "https://picsum.photos/seed/biolab/600/400"
    },
    {
      title: "Chemistry Lab - Litmus Test",
      description: "MR Education app for chemistry experiments with full hand tracking support.",
      tools: "Unity Game Engine",
      category: "MR",
      imageUrl: "https://picsum.photos/seed/chemlab/600/400"
    }
  ] as ProjectItem[],
  achievements: [
    {
      title: "Adobe Summit 2023",
      description: "Successfully established Bridgital Loom and won several appreciations from TCS and Adobe Leaders."
    },
    {
      title: "TCS Innovista 2024 Finalist",
      description: "Recognized for Digital Human Interview Assistant (DHIA)."
    },
    {
      title: "Trainer - Science Graduates",
      description: "Trained 1000+ Science Graduates annually in cutting edge technologies."
    },
    {
      title: "Trainer - Unity",
      description: "Trained 500+ associates annually in Unity Game Engine."
    },
    {
      title: "Metaverse Workshop",
      description: "Conducted and trained 6 batches of digital cadre associates successfully in FY 22-24."
    }
  ] as AchievementItem[]
};