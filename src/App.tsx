import FlaviusPhoto from "./assets/FlaviusPhoto.jpeg"

type CVData = {
  name: string
  title: string
  contacts: { label: string; value: string }[]
  portofolio: { label: string; value: string }[]
  about: string[]
  skills: { category: string; items: string[] }[]
  hobbies: string[]
  experience: { role: string; company: string; location: string; years: string; bullets: string[] }[]
  projects: { name: string; bullets: string[] }[]
  courses: { name: string; year: string }[]
  education: { school: string; degree: string; years: string; location?: string }[]
  photoUrl: string
}

const cvData: CVData = {
  name: "Flavius Mihailescu",
  title: "DevOps Engineer",
  contacts: [
    { label: "Location:", value: "Timisoara, Timis, Romania" },
    { label: "Phone:", value: "0734376186" },
    { label: "Email:", value: "flaviusmihailescu30@gmail.com" },
    { label: "Linkedin:", value: "www.linkedin.com/in/flavius-mihailescu-732535199" },
    { label: "", value: "" },
  ],
  portofolio: [
    { label: "eComerce App:", value: "https://online-shop-k7q2.onrender.com/" },
    { label: "Posts App:", value: "https://graphql-render-1.onrender.com" },
  ],
  about:
    ["☁️: Dedicated and ambitious developer with 5 years of professional experience in Software Development.",
    "🌐: Alongside my career, I actively build embedded solutions, web development applications, cloud architecture, database management, and DevOps automation, demonstrating my passion for continuous learning and versatility across the technology landscape. My diverse skill set and hands-on experience enable me to approach challenges creatively and deliver innovative platform engineering solutions."],
  skills: [
    { category: "Languages and Frameworks", items: ["JavaScript/TypeScript", "Python", "Bash", "PowerShell", "YAML", "CMake", "NodeJS", "ExpressJS", "React", "RESTful and GraphQL APIs", "C/C++", "C#", "Linux"] },
    { category: "Cloud and DevOps", items: ["AWS", "Azure", "Docker", "Kubernetes", "Helm", "Terraform (OpenTofu)", "Ansible", "Nginx", "Redis", "GitLab CI/CD & API", "GitHub Actions", "Chocolatey"] },
    { category: "Databases and Messaging", items: ["SQL", "MongoDB", "Firebase", "Kafka"] },
    { category: "Testing & Security", items: ["GTest", "Mocha", "Chai", "DevSecOps", "SonarQube", "Software Supply Chain Security"] },
    { category: "LLMs", items: ["GenerativeAI", "RAG", "LangChain", "MCPs", "Agents", "Skills"] },
    { category: "Social", items: ["Communication", "Teamwork", "Problem Solving", "Adaptability", "Creativity"] },
    { category: "Languages", items: ["English (Advanced)", "Romanian (Native)"] },
  ],
  hobbies: ["➤ Exploring world through sport", "➤ Exploring programming areas"],
  experience: [
    {
      role: "DevOps Engineer",
      company: "Porsche Engineering",
      location: "Timisoara - Remote",
      years: "June 2026 – Present",
      bullets: [
        "➤ Cloud Architecture & Infrastructure as Code (IaC)",
        "╰┈➤ Automated the provisioning of secure, scalable, and highly available cloud environments on Azure.",
        "╰┈➤ Defined and managed multi-environment cloud resources using Terraform, ensuring consistency from staging to production (CI/CD).",
        "➤ Container Orchestration & Platform Reliability",
        "╰┈➤ Deployed and managed containerized workloads using Kubernetes and Helm charts.",
        "╰┈➤ Enhanced cluster reliability, automated rollouts, and streamlined application scaling across modern cloud platforms.",
        "➤ Artifact Management & Package Registry Solutions",
        "╰┈➤ Configured and managed artifact repositories using GitLab Package Registry and JFrog Artifactory for build dependencies, binaries, and versioned releases.",
        "╰┈➤ Automated Windows environment provisioning and package management using Chocolatey within CI/CD build pipelines.",
        "➤ Automotive & Embedded CI/CD Optimization",
        "╰┈➤ Engineered robust build and release pipelines tailored for complex automotive environments, cross-compilation toolchains, and software supply chain security.",
        "╰┈➤ Maintained and optimized C/C++ dependency management using CMake and Conan to ensure reproducible, high-performance builds.",
      ]
    },
    {
      role: "DevOps Engineer",
      company: "Joyson Safety Systems",
      location: "Timisoara - Hybrid",
      years: "July 2023 – December 2025",
      bullets: [
        "➤ Designed and maintained scalable CI/CD pipelines using GitLab CI/CD, GitLab API integrations, and GitHub Actions, automating build, test, and deployment workflows for complex software architectures.",
        "➤ Managed and orchestrated containerized applications using Kubernetes (AKS) and Docker, ensuring high availability, automated rollouts, and efficient resource utilization.",
        "➤ Implemented Infrastructure as Code (IaC) using Terraform to provision and manage cloud infrastructure on Azure and AWS across multi-environment setups.",
        "➤ Integrated automated quality gates, static code analysis (SonarQube), and vulnerability scanning into CI/CD pipelines to enforce DevSecOps and software supply chain security best practices.",
        "➤ Built and optimized Python and Bash scripts for workflow automation, repository management, environment provisioning, and automated build system tasks (CMake).",
        "➤ Configured monitoring, logging, and observability stacks using Prometheus, Grafana, and Loki (deployed via Helm charts) for cloud-native workloads.",
        "➤ Implemented secure secret management and zero-credential runtimes using Azure Key Vault, Managed Identities, and External Secrets Operator.",
        "➤ Collaborated with cross-functional development and system administration teams to streamline release engineering and improve platform reliability.",
      ]
    },
    {
      role: "Software Engineer",
      company: "Continental Automotive",
      location: "Timisoara - Remote",
      years: "September 2021 – July 2023",
      bullets: [
        "➤ Developed and maintained Flash BootLoaders applications for instrument clusters.",
        "➤ Responsibilities: Developed new features and enhanced existing ones to improve the software update process for various vehicle components, especially instrumental clusters.",
        "➤ Involved within the Software team, translating requirements from the system team (which converted client requirements into software specifications) into implementation tasks.",
        "➤ Responsible for coding, testing, and integrating new functionality that ensures bugless updates for automotive components, especially instrumental clusters.",
      ]
    }
  ],
  projects: [
    {
      name: "Python Flask System Monitoring App — Full CI/CD & Cloud Infrastructure",
      bullets: [
        "➤ GitLab · Docker · Azure · Terraform · Kubernetes · Helm",
        "➤ A production-grade web application for real-time system monitoring (CPU, memory, disk, network, processes) with metrics export to Azure Blob Storage.",
        "➤ Built end-to-end with a focus on CI/CD automation, cloud-native security, software supply chain integrity, and infrastructure as code.",
        "➤ CI/CD (GitLab CI/CD & API): Multi-stage pipeline: automated testing (pytest + coverage), SonarQube static analysis & quality gates, Docker image build & push to Docker Hub, and Terraform/kubectl/Helm-driven deployment to Azure Container Apps and AKS; auto-deploy to Dev on merge to master; manual gate for Production; self-hosted GitLab runner (WSL2) for zero-minutes local execution; pipeline security: protected branch (push blocked), CODEOWNERS file for .gitlab-ci.yml approval, protected & masked CI variables, merge approval rules.",
        "➤ Infrastructure (Terraform + Azure): Fully IaC-provisioned multi-environment setup (Dev / Prod) with separate Terraform state backends (GitLab HTTP); Azure resources: Container Apps, AKS cluster, Key Vault, Storage Account (Blob Storage), Log Analytics Workspace, Resource Group; Service Principal with scoped RBAC (Contributor + User Access Administrator) for Terraform automation.",
        "➤ Kubernetes (AKS): Single AKS cluster with dev/prod namespace isolation, NGINX Ingress Controller, and External Secrets Operator pulling Docker credentials from Azure Key Vault — no secrets stored in manifests or cluster.",
        "➤ Canary Deployment of the new Application Version via Istio.",
        "➤ Auto Scaling based on metrics collected.",
        "➤ Prometheus metrics, Loki Logs and Grafana monitoring and observability (deployed via Helm Charts).",
        "➤ Security (Zero-Credential Runtime): Container App and AKS use System-Assigned Managed Identity — no credentials stored in the application or cluster; RBAC roles: Key Vault Secrets User (Docker credentials), Storage Blob Data Contributor (metrics snapshots); SAS tokens (user-delegation, keyless) for secure blob download links; local secrets managed via 1Password CLI.",
      ]
    },
    {
      name: "Face Blur Service - Photo and Video",
      bullets: [
        "➤ Serverless Video Processing Platform — AWS Cloud Architecture.",
        "➤ Engineered a multimedia production-ready serverless application for automated face detection and photo/video anonymization, showcasing modern cloud-native development and full-stack capabilities.",
        "➤ Automated Face Detection & Blurring utilizing Artificial Intelligence (AI) / Machine Learning (ML) services - Rekognition.",
        "➤ Backend & Frontend with JavaScript, NodeJS, React and CSS Styling (Responsive CSS with mobile-first approach).",
        "➤ Cloud Infrastructure (AWS): Implemented secure serverless architecture where users upload videos or images for automated face blurring. Uploads to S3 trigger Event Notifications that create messages in SQS Queues, invoking Lambda functions to perform AI-powered blur processing. The result is returned to the user from a separate S3 bucket in real-time through an API Gateway WebSocket connection, while video metadata and user sessions are maintained in DynamoDB during the video processing. Processed results are distributed globally through CloudFront CDN, with all resources secured by IAM Roles & Policies.",
        "➤ Video Processing: Utilized FFmpeg and GraphicsMagick to handle multiple media formats (mp4, mov, avi) and generate a blurred video output.",
      ]
    },
    {
      name: "E-Commerce Web Application",
      bullets: [
        "➤ Built full-stack e-commerce platform following MVC architecture with Node.js/Express.js backend and REST API communication.",
        "➤ Comprehensive security: CSRF protection, bcrypt encryption, JWT authentication, input validation, and secure file handling.",
        "➤ Dual database implementation (MySQL/Sequelize and MongoDB/Mongoose) with ACID/BASE-compliant transactions for comparative analysis.",
        "➤ Real-time features via Socket.io WebSocket, Redis caching for performance, and email notifications (Nodemailer/SendGrid).",
        "➤ Production deployment with Docker, SSL/TLS, Helmet security headers, compression, and unit testing (Mocha/Chai).",
      ]
    },
    {
      name: "IoT – Building Management System",
      bullets: [
        "➤ Designed and built a complete end-to-end solution: mechanical access control hardware, embedded IoT firmware, and mobile application that allow people to manage building access from anywhere in the world. The application provides real-time video surveillance and recording playback, Entry/Exit history tracking and analytics.",
        "➤ Key Services used: Mobile Development, Non Relational Database - Firebase, Embedded Systems with microcontroller.",
        "➤ Languages and Frameworks: JavaScript and NodeJS.",
      ]
    },
    {
      name: "Employee Payroll Management System",
      bullets: [
        "➤ Desktop HR & Payroll Management System featuring employee CRUD operations, automated salary calculations, and payslip reporting.",
        "➤ Designed with ACID transaction principles ensuring atomicity, consistency, isolation, and durability for all financial operations.",
        "➤ Languages and frameworks: C# .NET with Oracle SQL.",
      ]
    }
  ],
  courses: [
    { name: "Azure Course", year: "2026" },
    { name: "AWS Course", year: "2026" },
    { name: "Docker & Kubernetes Course", year: "2026" },
    { name: "Web Development Course", year: "2025" },
    { name: "JavaScript Course", year: "2025" },
  ],
  education: [
    {
      school: "Politehnica University of Timisoara",
      degree: "Master Degree — Automation and Computer Science Engineering (Minor in Informatics, Mathematics)",
      years: "2021 – 2023",
      location: "Timisoara"
    },
    {
      school: "Politehnica University of Timisoara",
      degree: "Bachelor Degree — Automation and Computer Science Engineering (Minor in Informatics, Mathematics)",
      years: "2017 – 2021",
      location: "Timisoara"
    }
  ],
  photoUrl: FlaviusPhoto
}

export const CVDark = () => {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: cvData.name,
    jobTitle: cvData.title,
    description: cvData.about,
    image: cvData.photoUrl,
    email: "mailto:flaviusmihailescu30@gmail.com",
    telephone: "0734376186",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Timisoara",
      postalCode: "307200",
      addressCountry: "RO"
    },
    worksFor: {
      "@type": "Organization",
      name: "Porsche Engineering"
    },
    alumniOf: cvData.education.map(ed => ({
      "@type": "CollegeOrUniversity",
      name: ed.school,
      address: ed.location
    })),
    knowsAbout: cvData.skills.flatMap(s => s.items)
  }

  return (
    <div className="min-h-dvh w-full bg-[white] text-slate-700">
      {/* SEO JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      <div className="w-full px-6 md:px-10 py-10">
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Sidebar */}
          <div className="md:col-span-1 space-y-6">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden bg-slate-800">
              <img
                src={cvData.photoUrl}
                alt={`Portrait of ${cvData.name}, ${cvData.title}`}
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-3xl font-bold text-black">{cvData.name}</h1>
            <p className="text-slate-900">{cvData.title}</p>

            <div className="space-y-2 text-sm">
              {cvData.contacts.map((c, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-black">{c.label}</span>
                  <span className="text-slate-500">{c.value}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm">
            <h2 className="text-lg font-semibold text-black">Portofolio</h2>
              {cvData.portofolio.map((c, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-black">{c.label}</span>
                  <span className="text-slate-500"><a href={c.value} className="underline" target="_blank" rel="noopener noreferrer">{c.value}</a></span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-black">Skills</h2>
              {cvData.skills.map(group => (
                <div key={group.category}>
                  <h3 className="text-sm font-medium text-black">{group.category}</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {group.items.map(s => (
                      <span
                        key={s}
                        className="px-3 py-1 rounded border border-dark-700/60 bg-[royalblue] text-white text-sm"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h2 className="text-lg font-semibold text-black">Hobbies</h2>
              <p className="mt-2 text-slate-500">
                <ul>
                    {cvData.hobbies.map((e, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 bg-slate-400/80" />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-lg font-semibold text-black">About Me</h2>
            <div className="rounded-2xl border border-slate-800 bg-[royalblue] p-6 text-slate-100">
            <ul>
              {cvData.about.map((e, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 bg-slate-400/80" />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>
            <h2 className="text-lg font-semibold text-black">Experience</h2>
            <div className="grid gap-3">
              {cvData.experience.map((e, idx) => (
                <div key={idx} className="rounded-2xl border border-slate-800 bg-[royalblue] p-5">
                  <div className="flex flex-wrap justify-between gap-2 text-sm">
                    <h3 className="font-medium text-slate-100">{e.role} — {e.company}</h3>
                    <time className="text-slate-400">{e.years}</time>
                  </div>
                  <p className="mt-1 text-slate-400">{e.location}</p>
                  {e.bullets.length > 0 && (
                    <ul className="text-slate-100">
                      {e.bullets.map((b, i) => {
                        const words = b.trim().split(' ');
                        const firstWord = words[0];
                        const restOfText = words.slice(1).join(' ');

                        return (
                          <li key={i} className="flex items-start gap-3">
                            <span className="mt-2 h-1.5 bg-dark-400/80" />
                            <span>
                              <span className="text-white font-bold">{firstWord} </span>
                              <span>{restOfText}</span>
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <h2 className="text-lg font-semibold text-black">Projects</h2>
            <div className="grid gap-3">
              {cvData.projects.map((p, idx) => (
                <div key={idx} className="rounded-2xl border border-slate-800 bg-[royalblue] p-5">
                  <h3 className="font-medium text-slate-100">{p.name}</h3>
                  <ul className="mt-1 text-slate-100">
                    {p.bullets.map((b, i) => {
                      const words = b.trim().split(' ');
                      return (
                        <li key={i} className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 bg-dark-400/80" />
                          <span>
                            <span className="text-white font-bold">{words[0]} </span>
                            <span>{words.slice(1).join(' ')}</span>
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            <h2 className="text-lg font-semibold text-black">Education</h2>
            <div className="grid gap-3">
              {cvData.courses.map((c, i) => (
                <div key={i} className="rounded-2xl border border-slate-800 bg-[royalblue] p-5">
                  <div className="flex flex-wrap justify-between gap-2 text-sm">
                    <h3 className="font-medium text-slate-100">{c.name}</h3>
                    <time className="text-slate-100">{c.year}</time>
                  </div>
                </div>
              ))}
              {cvData.education.map((ed, i) => (
                <div key={i} className="rounded-2xl border border-slate-800 bg-[royalblue] p-5">
                  <div className="flex flex-wrap justify-between gap-2 text-sm">
                    <h3 className="font-medium text-slate-100">{ed.degree}</h3>
                    <time className="text-slate-100">{ed.years}</time>
                  </div>
                  <p className="mt-1 text-slate-100">
                    {ed.school}{ed.location ? ` — ${ed.location}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
