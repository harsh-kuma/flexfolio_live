export const developerSchema = [
  // 🔹 PERSONAL (Merged Image here)
  {
    section: "Personal Details",
    fields: [
      { name: "image", label: "Profile Image", type: "file" },
      { name: "fullName", label: "Full Name", type: "text", required: true, placeholder: "John Doe" },
      { name: "email", label: "Email", type: "email", placeholder: "john@example.com" },
      { name: "phone", label: "Phone", type: "tel", placeholder: "+1 (555) 000-0000" },
      { name: "location", label: "Location", type: "text", placeholder: "New York, USA" },
      { name: "resume", label: "Resume (PDF)", type: "document" },
    ],
  },
  // 🔹 PROFESSIONAL
  {
    section: "Professional Overview",
    fields: [
      { name: "title", label: "Job Title", type: "text", placeholder: "Full Stack Developer" },
      { name: "bio", label: "Short Bio", type: "textarea", placeholder: "Full Stack Developer passionate about..." },
      { name: "skills", label: "Core Skills", type: "tags" },
      { name: "about", label: "professional description", type: "textarea", placeholder: "I am a MERN stack developer with experience ..."}
    ],
  },
  // 🔹 SOCIAL
  {
    section: "Social Links",
    fields: [
      { name: "github", label: "GitHub URL", type: "text", placeholder: "https://github.com/..." },
      { name: "linkedin", label: "LinkedIn URL", type: "text", placeholder: "https://linkedin.com/in/..." },
    ],
  },
  // 🔹 PROJECTS
  {
    section: "Projects",
    key: "projects",
    repeatable: true,
    fields: [
      { name: "title", label: "Project Title", type: "text", placeholder: "E-commerce Platform" },
      { name: "year", label: "Year", type: "text", placeholder: "2023" },
      { name: "github", label: "GitHub Link", type: "text", placeholder: "https://github.com/..." },
      { name: "live", label: "Live Link", type: "text", placeholder: "https://myproject.com" },
      { name: "description", label: "Description", type: "textarea", placeholder: "Describe what you built..." },
      { name: "skills", label: "Tech Stack", type: "tags" },
      {name: "image",label: "Project Screenshot",type: "file"},
    ],
  },
  // 🔹 EXPERIENCE
  {
    section: "Experience",
    key: "experience",
    repeatable: true,
    fields: [
      {
        name: "company",
        label: "Company",
        type: "autocomplete",
        placeholder: "Search company name...",
        mapResult: (item) => ({
          company: item.name,
          companyDomain: item.domain,
          companyLogo: item.logo || (item.domain ? `https://img.logo.dev/${item.domain}?token=pk_BxQc27sjQO-zNmnI6_yF7Q` : ""),
        }),
      },
      { name: "companyDomain", type: "hidden" },
      { name: "companyLogo", type: "hidden" },
      { name: "role", label: "Role", type: "text", placeholder: "Software Engineer" },
      {
        name: "jobType",
        label: "Job Type",
        type: "select",
        options: ["Full-time", "Part-time", "Internship", "Freelance", "Contract"],
      },
      { name: "startDate", label: "Start Date", type: "date" },
      { name: "endDate", label: "End Date", type: "date" },
      { name: "current", label: "I currently work here", type: "checkbox" },
      { name: "description", label: "Description & Achievements", type: "textarea", placeholder: "Led a team of 5 to deliver..." },
      { name: "skills", label: "Skills Used", type: "tags" },
    ],
  },
  // 🔹 Certificate
  {
  section: "Certificates",
  repeatable: true,
  key: "certificates",

  fields: [
    {
      name: "title",
      label: "Certificate Name",
      type: "text"
    },

    {
      name: "issuer",
      label: "Issuer",
      type: "text"
    },

    {
      name: "issueDate",
      label: "Issue Date",
      type: "date"
    },

    {
      name: "credentialUrl",
      label: "Credential URL",
      type: "url"
    },

    {
      name: "image",
      label: "Certificate Image",
      type: "file"
    }
  ]
}
];

export const developerMinimalSchema = [
  // 🔹 PERSONAL (Merged Image here)
  {
    section: "Personal Details",
    fields: [
      { name: "image", label: "Profile Image", type: "file" },
      { name: "fullName", label: "Full Name", type: "text", required: true, placeholder: "John Doe" },
      { name: "email", label: "Email", type: "email", placeholder: "john@example.com" },
      { name: "phone", label: "Phone", type: "tel", placeholder: "+1 (555) 000-0000" },
      { name: "location", label: "Location", type: "text", placeholder: "New York, USA" },
      { name: "resume", label: "Resume (PDF)", type: "document" },
    ],
  },
  // 🔹 PROFESSIONAL
  {
    section: "Professional Overview",
    fields: [
      { name: "title", label: "Job Title", type: "text", placeholder: "Full Stack Developer" },
      { name: "bio", label: "Short Bio", type: "textarea", placeholder: "Full Stack Developer passionate about..." },
      { name: "skills", label: "Core Skills", type: "tags" },
      { name: "about", label: "professional description", type: "textarea", placeholder: "I am a MERN stack developer with experience ..."}
    ],
  },
  // 🔹 SOCIAL
  {
    section: "Social Links",
    fields: [
      { name: "github", label: "GitHub URL", type: "text", placeholder: "https://github.com/..." },
      { name: "linkedin", label: "LinkedIn URL", type: "text", placeholder: "https://linkedin.com/in/..." },
    ],
  },
  // 🔹 PROJECTS
  {
    section: "Projects",
    key: "projects",
    repeatable: true,
    fields: [
      { name: "title", label: "Project Title", type: "text", placeholder: "E-commerce Platform" },
      { name: "year", label: "Year", type: "text", placeholder: "2023" },
      { name: "github", label: "GitHub Link", type: "text", placeholder: "https://github.com/..." },
      { name: "live", label: "Live Link", type: "text", placeholder: "https://myproject.com" },
      { name: "description", label: "Description", type: "textarea", placeholder: "Describe what you built..." },
      { name: "skills", label: "Tech Stack", type: "tags" },
      {name: "image",label: "Project Screenshot",type: "file"},
    ],
  },
  // 🔹 EXPERIENCE
  {
    section: "Experience",
    key: "experience",
    repeatable: true,
    fields: [
      {
        name: "company",
        label: "Company",
        type: "autocomplete",
        placeholder: "Search company name...",
        mapResult: (item) => ({
          company: item.name,
          companyDomain: item.domain,
          companyLogo: item.logo || (item.domain ? `https://img.logo.dev/${item.domain}?token=pk_BxQc27sjQO-zNmnI6_yF7Q` : ""),
        }),
      },
      { name: "companyDomain", type: "hidden" },
      { name: "companyLogo", type: "hidden" },
      { name: "role", label: "Role", type: "text", placeholder: "Software Engineer" },
      {
        name: "jobType",
        label: "Job Type",
        type: "select",
        options: ["Full-time", "Part-time", "Internship", "Freelance", "Contract"],
      },
      { name: "startDate", label: "Start Date", type: "date" },
      { name: "endDate", label: "End Date", type: "date" },
      { name: "current", label: "I currently work here", type: "checkbox" },
      { name: "description", label: "Description & Achievements", type: "textarea", placeholder: "Led a team of 5 to deliver..." },
      { name: "skills", label: "Skills Used", type: "tags" },
    ],
  },
];


export const designerSchema = [
  {
    section: "Personal Details",
    fields: [
      { name: "image", label: "Profile Image", type: "file" },
      { name: "fullName", label: "Full Name", type: "text", required: true, placeholder: "Alex Morgan" },
      { name: "email", label: "Email", type: "email", placeholder: "alex@example.com" },
      { name: "phone", label: "Phone", type: "tel", placeholder: "+91 9876543210" },
      { name: "location", label: "Location", type: "text", placeholder: "Jaipur, India" },
      { name: "resume", label: "Resume (PDF)", type: "document" },
    ],
  },
  {
    section: "Professional Overview",
    fields: [
      { name: "title", label: "Professional Title", type: "text", placeholder: "UI/UX Designer" },
      { name: "bio", label: "Short Introduction", type: "textarea", placeholder: "I create meaningful digital experiences..." },
      { name: "about", label: "About Me", type: "textarea", placeholder: "Tell clients about your design journey, approach and experience..." },
      { name: "specialization", label: "Design Specialization", type: "tags" },
      { name: "skills", label: "Design Skills", type: "tags" },
      { name: "designTools", label: "Tools & Software", type: "tags" },
    ],
  },
  {
    section: "Social & Design Links",
    fields: [
      { name: "linkedin", label: "LinkedIn URL", type: "url", placeholder: "https://linkedin.com/in/..." },
      { name: "behance", label: "Behance URL", type: "url", placeholder: "https://behance.net/..." },
      { name: "dribbble", label: "Dribbble URL", type: "url", placeholder: "https://dribbble.com/..." },
      { name: "figma", label: "Figma Profile URL", type: "url", placeholder: "https://figma.com/@..." },
      { name: "website", label: "Personal Website", type: "url", placeholder: "https://example.com" },
    ],
  },
  {
    section: "Design Projects & Case Studies",
    key: "projects",
    repeatable: true,
    fields: [
      { name: "title", label: "Project Title", type: "text", placeholder: "Food Delivery App Redesign" },
      { name: "category", label: "Project Category", type: "select", options: ["UI Design", "UX Design", "Mobile App", "Website Design", "Dashboard", "Brand Identity", "Product Design", "Other"] },
      { name: "year", label: "Project Year", type: "text", placeholder: "2026" },
      { name: "role", label: "Your Role", type: "text", placeholder: "UI/UX Designer" },
      { name: "client", label: "Client / Company", type: "text", placeholder: "Company or personal project" },
      { name: "description", label: "Project Overview", type: "textarea", placeholder: "Describe the project..." },
      { name: "problem", label: "Problem Statement", type: "textarea", placeholder: "What problem were you solving?" },
      { name: "solution", label: "Design Solution", type: "textarea", placeholder: "Explain your design solution..." },
      { name: "process", label: "Design Process", type: "textarea", placeholder: "Research, wireframes, prototyping, testing..." },
      { name: "tools", label: "Tools Used", type: "tags" },
      { name: "image", label: "Main Project Cover", type: "file" },
      { name: "figmaLink", label: "Figma Prototype Link", type: "url", placeholder: "https://figma.com/..." },
      { name: "live", label: "Live Project Link", type: "url", placeholder: "https://example.com" },
      { name: "behanceLink", label: "Behance Case Study", type: "url", placeholder: "https://behance.net/..." },
    ],
  },
  {
    section: "Work Experience",
    key: "experience",
    repeatable: true,
    fields: [
      { name: "company", label: "Company Name", type: "text", placeholder: "Company name" },
      { name: "role", label: "Job Title", type: "text", placeholder: "Senior UI/UX Designer" },
      { name: "jobType", label: "Employment Type", type: "select", options: ["Full-time", "Part-time", "Internship", "Freelance", "Contract"] },
      { name: "startDate", label: "Start Date", type: "date" },
      { name: "endDate", label: "End Date", type: "date" },
      { name: "current", label: "Currently Working Here", type: "checkbox" },
      { name: "description", label: "Responsibilities & Achievements", type: "textarea", placeholder: "Describe your work..." },
      { name: "skills", label: "Skills Used", type: "tags" },
    ],
  },
  {
    section: "Education",
    key: "education",
    repeatable: true,
    fields: [
      { name: "degree", label: "Degree / Course", type: "text", placeholder: "Bachelor of Design" },
      { name: "institution", label: "Institution", type: "text", placeholder: "University name" },
      { name: "startDate", label: "Start Date", type: "date" },
      { name: "endDate", label: "End Date", type: "date" },
      { name: "description", label: "Details", type: "textarea", placeholder: "Specialization, achievements..." },
    ],
  },
  {
    section: "Certifications & Awards",
    key: "certificates",
    repeatable: true,
    fields: [
      { name: "title", label: "Certificate / Award Name", type: "text" },
      { name: "issuer", label: "Issued By", type: "text" },
      { name: "issueDate", label: "Issue Date", type: "date" },
      { name: "credentialUrl", label: "Credential URL", type: "url" },
      { name: "image", label: "Certificate Image", type: "file" },
    ],
  },
  {
    section: "Testimonials",
    key: "testimonials",
    repeatable: true,
    fields: [
      { name: "name", label: "Client Name", type: "text", placeholder: "Client name" },
      { name: "position", label: "Client Position", type: "text", placeholder: "Founder at Company" },
      { name: "company", label: "Company", type: "text" },
      { name: "message", label: "Testimonial", type: "textarea", placeholder: "What did the client say about your work?" },
      { name: "image", label: "Client Photo", type: "file" },
    ],
  },
];


