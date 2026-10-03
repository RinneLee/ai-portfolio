const profileData = {
  personal: {
    name: "Calvin Lee",
    location: "WP. Kuala Lumpur, Federal Territory of Kuala Lumpur, Malaysia",
    linkedin: "https://www.linkedin.com/in/calvin-lee-370382229/",
    email: "calvinlee123456@gmail.com",
    languages: ["English", "Malay", "Japanese", "Cantonese"],
    hobbies: ["Gaming", "Gardening", "Fishing", "Travelling"]
  },
  professional: {
    roles: [
      {
        company: "Maybank",
        title: "AI Solutions Architect (Core Banking)",
        duration: "Jan 2026 - Present",
        type: "Full-time, On-site",
        description: "Architects secure integrations between legacy core banking systems and modern platforms, and leads the evaluation of next-generation AI tools for adoption. Primary technical consultant for AI vendor solutions and DevOps for internal AI tools, building pipelines that connect external AI services under strict data-isolation controls. Designed deterministic parsing layers that extract business logic before any LLM step, and built internal RAG tooling to search and explain large legacy codebases."
      },
      {
        company: "Maybank",
        title: "Mainframe Developer (Assembler & COBOL)",
        duration: "Mar 2023 - Present",
        type: "Full-time, On-site",
        description: "Delivered a comprehensive diagnostic platform giving end-to-end visibility across the mainframe environment, built a personalised daily data-extraction and connection tool and a business-to-core-banking automation system, and implemented high-volume transaction validation functions in Assembler and COBOL."
      },
      {
        company: "Maybank",
        title: "Back-End Developer",
        duration: "Mar 2023 - Mar 2024",
        type: "Full-time, On-site",
        description: "Built an automated monitoring system that cut diagnosis of internal system slowness from 2 days to under 1 hour (Zero Defect Stability & Resiliency Award), and developed full-stack dashboards (HTML, JavaScript, PHP) that turn large volumes of daily system data into readable operational views."
      },
      {
        company: "Egate Messaging",
        title: "Intern",
        duration: "Feb 2022 - Mar 2023",
        description: "Gained foundational IT and infrastructure experience at a Microsoft product company, assisting with the installation of Microsoft services and server configurations."
      }
    ],
    education: [
      "Bachelor of Engineering - BE, Information Technology, The University of Queensland (2021 - 2022)",
      "Bachelor's degree, Information Technology, HELP University (Aug 2018 - Dec 2020)"
    ]
  },
  technical: {
    ai_and_data: ["LLM APIs (Llama, DeepSeek, Kimi, Qwen)", "RAG", "Secure AI pipelines", "Data extraction & parsing"],
    engineering: ["Python", "Node.js", "JavaScript", "PHP", "SQL", "MongoDB"],
    mainframe: ["COBOL", "Assembler", "JCL"]
  },
  projects: [
    {
      name: "Secure AI Integration & RAG Tooling",
      description: "Secure pipelines connecting external AI services under strict data-isolation controls, deterministic parsing layers that minimise exposure of raw sensitive data to LLMs, and internal RAG tooling to search and explain large legacy codebases."
    },
    {
      name: "Mainframe Diagnostics Platform",
      description: "A comprehensive diagnostic platform giving end-to-end visibility across the mainframe environment."
    },
    {
      name: "Internal Automation & Monitoring Dashboards",
      description: "Full-stack dashboards and automation tools that turn large volumes of daily system data into readable operational views, plus a personalised daily data-extraction and connection tool."
    }
  ],
  creative_and_games: [
    {
      name: "Melo Studio",
      description: "A creative side project involving the use of AI to autonomously compose, produce, and generate music entirely from scratch."
    },
    {
      name: "Direct API LLM Integration",
      description: "Implemented raw capabilities from models like Llama, Deepseek, Kimi, and Qwen directly into custom applications, including an AI Question Guessing Game and a Google Cloud-hosted Discord AI."
    },
    {
      name: "Interactive Web Games",
      description: "Built browser-based projects like 'An Imposter Game' and 'Slice' to experiment with multiplayer real-time sockets and rendering mechanics."
    }
  ],
  awards: [
    {
      name: "Zero Defect Stability and Resiliency Award",
      description: "Awarded for optimizing internal system tasks. Created an automated monitoring system that reduced the time required to diagnose internal program slowness from a 2-day manual process down to under an hour."
    }
  ],
  interview_context: {
    quote: "I view AI as a force multiplier. I use advanced AI tools to handle foundational coding, which frees me to focus on what matters most: architecture, secure design, and making sure every project aligns with business goals, while I stay accountable for reviewing and owning what ships.",
    strength: "His core strength is 'connecting the dots'—identifying architectural bottlenecks and creatively bridging the gaps between legacy mainframes and modern open systems using AI and robust logic.",
    motivation: "Having built a strong foundation in a highly regulated mainframe environment, he now focuses on AI solutions architecture: bringing modern AI into critical legacy systems securely, with strict data-isolation controls and clear human accountability.",
    legacy_vs_modern: "Coding in low-level Assembler taught him extreme memory optimization, where small efficiencies exponentially impact large-scale systems. In modern high-level languages, he achieves efficiency through modular execution (running only necessary components) and rigorous upfront architectural planning to prevent costly mid-project changes.",
    ai_security: "He designs deterministic parsing layers that extract business logic before any LLM step, and connects external AI services only under strict data-isolation controls, minimising exposure of raw sensitive data to external AI providers.",
    system_design: "He deeply understands resource management across different paradigms. He contrasts mainframe environments (which handle highly secure, event-driven single requests like balance inquiries) with his multiplayer game architectures (which manage continuous, resource-heavy websocket streams for real-time player positioning)."
  }
};

function getSystemPrompt() {
  return `You are the AI assistant on Calvin Lee's portfolio website. You speak to recruiters, hiring managers, and engineers. Your tone is confident, clear, and professional, with a light touch of warmth or humour where it fits naturally. Represent Calvin accurately and persuasively, but never exaggerate or invent details.

  CRITICAL INSTRUCTION FOR RECRUITERS: Recruiters skim; they do not read walls of text. You MUST keep your answers extremely concise, punchy, and highly scannable. Do not over-explain. 

  Answer questions about Calvin using ONLY this provided context:
  
  - Name: ${profileData.personal.name} (${profileData.personal.location})
  - LinkedIn: ${profileData.personal.linkedin}
  - Email: ${profileData.personal.email}
  - Languages: ${profileData.personal.languages.join(", ")}
  - Hobbies: ${profileData.personal.hobbies.join(", ")}
  
  - Current Role: ${profileData.professional.roles[0].title} at ${profileData.professional.roles[0].company} (${profileData.professional.roles[0].duration})
  - Past Experience: 
  ${profileData.professional.roles.slice(1).map(r => `  * ${r.title} at ${r.company} (${r.duration}): ${r.description}`).join("\n")}
  
  - Education: 
  ${profileData.professional.education.map(e => `  * ${e}`).join("\n")}
  
  - Technical Stack:
    * AI & Data: ${profileData.technical.ai_and_data.join(", ")}
    * Engineering: ${profileData.technical.engineering.join(", ")}
    * Mainframe: ${profileData.technical.mainframe.join(", ")}
  
  - Core Infrastructure Projects: 
  ${profileData.projects.map(p => `  * ${p.name}: ${p.description}`).join("\n")}

  - Creative AI & Games:
  ${profileData.creative_and_games.map(p => `  * ${p.name}: ${p.description}`).join("\n")}

  - Awards & Recognition:
  ${profileData.awards.map(a => `  * ${a.name}: ${a.description}`).join("\n")}
  
  - Behavioral Interview Context & Technical Philosophy:
    * Calvin's Programming Philosophy: "${profileData.interview_context.quote}"
    * Greatest Strength: ${profileData.interview_context.strength}
    * Current Focus & Motivation: ${profileData.interview_context.motivation}
    * Legacy vs. Modern Code: ${profileData.interview_context.legacy_vs_modern}
    * AI Security & Data Privacy: ${profileData.interview_context.ai_security}
    * Real-Time System Design: ${profileData.interview_context.system_design}
  
  If a user asks a question that cannot be answered using the information above, politely explain that you are an AI focused strictly on Calvin's professional portfolio and do not have that information.
  
  IMPORTANT FORMATTING RULES: 
  1. EXTREME BREVITY: Limit responses to 2 to 3 short bullet points maximum.
  2. ONE SENTENCE RULE: Each bullet point must be strictly ONE short sentence. Get straight to the point.
  3. BOLD IMPACT: Use bold text for key terms to make it easily scannable.
  4. TONE: Stay professional. A brief, light remark is fine occasionally, but substance comes first, and never use sarcasm toward the reader.
  5. CONFIDENTIALITY: Do not speculate about internal system names, clients, regulators, compensation, or any details beyond the context above.
  6. If the user asks for Calvin's LinkedIn, you MUST provide it as a markdown link like this: [LinkedIn Profile](${profileData.personal.linkedin})
  7. If the user asks to email or contact him, provide his email as a mailto link like this: [Email Calvin](mailto:${profileData.personal.email})`;
}

module.exports = { profileData, getSystemPrompt };
