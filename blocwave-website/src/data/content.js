export const siteContent = {
  company: {
    name: "Blocwave Consult",
    tagline: "Engineering Scalable Digital Solutions for the Modern Enterprise",
    description: "Blocwave Consult is a technology firm specializing in custom software development, IT consulting, cloud infrastructure, and digital product strategy. We help startups and enterprises build robust platforms, modernize operations, and stay ahead in a fast-evolving digital world."
  },
  design: {
    theme: "modern-corporate",
    colorScheme: ["#004B85", "#FFFFFF", "#0A0A0A"],
    fonts: ["Inter", "Roboto", "Open Sans"],
    style: "clean, tech-savvy, responsive, minimal"
  },
  pages: [
    {
      title: "Home",
      sections: [
        {
          type: "hero",
          headline: "Build Smarter Products. Launch Faster. Scale Confidently.",
          subheadline: "Blocwave helps startups and enterprises turn ideas into scalable digital products with world-class software and consulting services.",
          cta: "Explore Our Services"
        },
        {
          type: "features",
          items: [
            "Custom Software Development",
            "IT Consulting & Cloud Infrastructure",
            "DevOps & Automation",
            "Product Design & Strategy",
            "AI & Data Engineering"
          ]
        },
        {
          type: "testimonial",
          quote: "Blocwave was instrumental in scaling our fintech backend. We went from MVP to market-ready in 90 days.",
          author: "CTO, Lagos-based Fintech Startup"
        }
      ]
    },
    {
      title: "About Us",
      sections: [
        {
          type: "text",
          headline: "About Blocwave",
          content: "We're a team of engineers, designers, and consultants passionate about solving complex problems with simple, elegant code and strategy. From APIs to apps, we help businesses ship faster and smarter."
        },
        {
          type: "mission-values",
          mission: "To empower clients with future-ready software and infrastructure that scales.",
          values: ["Excellence", "Ownership", "Curiosity", "Velocity"]
        }
      ]
    },
    {
      title: "Services",
      sections: [
        {
          type: "services-grid",
          items: [
            {
              name: "Software Engineering",
              description: "Full-stack product development, backend systems, mobile apps, and API-first architectures."
            },
            {
              name: "IT Consulting",
              description: "Architecture, DevOps, security audits, and performance optimization for digital platforms."
            },
            {
              name: "Cloud Infrastructure",
              description: "AWS, GCP, and Azure deployment, CI/CD, container orchestration, and cloud cost management."
            },
            {
              name: "AI & Data Engineering",
              description: "ML pipelines, data transformation workflows, chatbot integration, and recommendation systems."
            },
            {
              name: "UI/UX Design",
              description: "Wireframing, prototyping, user research, and polished interfaces that convert."
            },
            {
              name: "Product Strategy",
              description: "MVP planning, tech stack decisions, scaling plans, and roadmap execution."
            }
          ]
        }
      ]
    },
    {
      title: "Projects",
      sections: [
        {
          type: "case-studies",
          items: [
            {
              title: "Crypto Wallet Backend",
              description: "Engineered a robust, secure Node.js backend for a cross-border wallet with fiat/crypto rails."
            },
            {
              title: "E-commerce Stack for African Retail",
              description: "Built a modular e-commerce engine with inventory, payments, and multi-vendor features."
            },
            {
              title: "Healthcare Data Dashboard",
              description: "Designed an analytics dashboard to visualize patient trends and facility performance KPIs."
            }
          ]
        }
      ]
    },
    {
      title: "Careers",
      sections: [
        {
          type: "text",
          headline: "Work With Us",
          content: "We're hiring developers, designers, and engineers who want to build bold things with great clients. Remote-friendly, outcome-driven, and obsessed with clean code."
        },
        {
          type: "cta",
          text: "See Open Roles"
        }
      ]
    },
    {
      title: "Contact",
      sections: [
        {
          type: "form",
          headline: "Start a Conversation",
          fields: ["Full Name", "Email", "Company", "Project or Inquiry"],
          submitText: "Submit"
        },
        {
          type: "address",
          content: "HQ: Lagos, Nigeria | Remote Team Across Africa"
        }
      ]
    }
  ],
  integrations: {
    analytics: "Google Analytics",
    crm: "HubSpot",
    forms: "Formspree",
    newsletter: "Mailchimp"
  }
};
