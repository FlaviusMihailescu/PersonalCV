import FlaviusPhoto from "./assets/FlaviusPhoto.jpeg"

type CVData = {
  name: string
  title: string
  contacts: { label: string; value: string }[]
  portofolio: { label: string; value: string }[]
  about: string[]
  skills: string[]
  hobbies: string[]
  experience: { role: string; company: string; location: string; years: string; bullets: string[] }[]
  education: { school: string; degree: string; years: string; location?: string }[]
  photoUrl: string
}

const cvData: CVData = {
  name: "Flavius Mihailescu",
  title: "Software Engineer",
  contacts: [
    { label: "Location:", value: "Timisoara, 307200" },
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
    ["🚘: I am a dedicated and ambitious developer with over 4 years of professional experience in the automotive industry specializing in AUTOSAR and related technologies.",
    "🌐: Alongside my automotive career, I have actively developed personal projects in web development, mobile applications, and database management, demonstrating my passion for continuous learning and versatility in the tech field. My diverse skill set and hands-on experience enable me to approach challenges creatively and deliver innovative solutions."],
  skills: ["JavaScript", "NodeJS", "ExpressJS","REST APIs", "MongoBD", "Firebase", "Sql", "Git", "Jenkins", "SVN", "Agile", "C/C++", "Embedded Systems"],
  hobbies: ["➤ Exploring world through sport", "➤ Exploring programming areas"],
  experience: [
    {
      role: "Javascript - NodeJS",
      company: "Personal Projects",
      location: "Remote",
      years: "Present",
      bullets: [
        "➤ I have independently initiated the development of web applications, actively working to enhance my skills across all aspects of backend development.",
        "➤ Currently, my focus is on mastering backend technologies using JavaScript, Node.js, Express.js, Sql and Non-Sql Databases, with the goal of building robust, scalable, and efficient server-side solutions.",
        "➤ At the Moment, I'm working to create an online shop trying to cover as much features it's possible from NodeJS and ExpressJS technologies.",
        "➤ Project functionalities: Authentication - SignUp & SignIn & Password Reset, Validation, Buy Product - Add to Cart and Order it, Generate PDF Orders, Add New Product and Edit Products based on your account, Product Details, See products on pages.",
        "➤ Technologies",
        "╰┈➤ The project was build following MVC - Separation of Concerns",
        "╰┈➤ I used Middlewares / Endpoints and routes to handle requests from client",
        "╰┈➤ Body parser to parse data from client",
        "╰┈➤ File System Handle to parse file data from client",
        "╰┈> Handling: Upload, Download, Filter(multer with mimetype and PdfKit with styling and pipe creation)",
        "╰┈➤ I was trying both types (SQL and NonSql) of databases to see which one is better in case of my project",
        "╰┈> Sql: MySql Clasic and Sequelize package following the ACID properties",
        "╰┈> MongoDb: Clasic and Mongoose package(and compass)",
        "╰┈➤ I protected the site against CSRF attacks using CSURF Express Library",
        "╰┈➤ I made validation for all input fields in frontend side using constrains and multer library",
        "╰┈➤ Send mail feature for password reset via NodeMailer - Sendgrid - Twilio",
        "╰┈➤ Authentication and Authorization safety: crypto, bcrypt and Token",
        "╰┈➤ Error Handling",
        "╰┈➤ Pagination",
        "╰┈➤ Communication Client-Server via REST APIs",
        "╰┈➤ WebSocket via Socket.io",
        "╰┈➤ Deployment(Helmet, SSL/TLS, compression)",
        "╰┈➤ Unit testing using Mocha an Chai packages",
        "",
        "➤ Access Portofolio websites to see the projects!"
      ]
    },
    {
      role: "Software Engineer",
      company: "Joyson Safety Systems",
      location: "Timisoara - Hybrid",
      years: "Jul 2023 – Dec 2025",
      bullets: [
        "➤ I was worked for two and a half years contributing to the development of a platform (Basic Software) that is designed to be adaptable with minimal adjustments based on client requirements, serving as a foundation for all company projects.",
        "➤ Worked on software for intelligent seat belts and steering wheels, including retraction and pretensioning systems for seat belts, hand-on detection, airbag deployment, and associated software and hardware components.",
        "➤ Collaborated with software, hardware, and system teams to create a prototype that serves as the basis for all upcoming company projects.",
        "➤ Gained an overview understanding of a complete project lifecycle management, including system team and client interaction, from initial development to integration.",
        "➤ Explored various AUTOSAR fields (Basic SW, MCAL, RTE) and deepening knowledge in some components via implementation or integration of modules(Diagnosis, MCAL, Mpu, SBC, Functional Safety, Cyber Security).",
        "➤ Enjoined with new tools such as Vector Stack (DaVinci's, Candela, Canoe), WinIdea debugging, SVN version control, Bamboo for continuous integration, and enterprise architect tool.",
      ]
    },
    {
      role: "C# .NET Mobile Android Application, Embedded and Microcontroller, Firebase, IOT",
      company: "Personal Project",
      location: "Remote",
      years: "Jan 2023 - Jul 2023",
      bullets: [
        "➤ Project Description",
        "╰┈➤ Intercom system with control from a mobile application, with the ability to view the history and perform video surveillance.",
        "➤ Technologies",
        "╰┈➤ MobileAPP",
        "╰┈> Notification | RealTime Calling | Notfications| Calls History | Live surveillance | Video History in Cloud | Separation based on Account",
        "╰┈> SignUp | SignIn | 2FA Authentication | Password Reset | RealTime Validation",
        "╰┈➤ Embedded",
        "╰┈> PWM Motor | PIR Sesor | LCD and Keyboard | H Bridge | Leds and Buttons",
        "╰┈➤ Firebase",
        "╰┈> Accounts Table | Calls Tables | Video storage | Relationship based on accounts",
        "➤ Project Presentation",
        "╰┈➤ https://youtu.be/N3Szf0RnGhs?si=ezPPJueCu6LoRhE9", 
        "╰┈➤ https://youtu.be/xMZaaEF9UmE?si=zleXr6QoRKumRpoX"
      ]
    },
    {
      role: "Software Engineer",
      company: "Continental Automotive",
      location: "Timisoara - Remote",
      years: "Sep 2021 – Jul 2023",
      bullets: [
        "➤ I was working as a Flash BootLoader developer for instrument clusters.",
        "➤ Developed new features and enhanced existing ones to improve the software update process for various vehicle components, especially instrumental clusters.",
        "➤ Worked within the Software team, translating requirements from the system team (which converted client requirements into software specifications) into implementation tasks.",
        "➤ Responsible for coding, testing, and integrating new functionality that ensures bugless updates for automotive components, especially instrumental clusters.",
        "➤ Contributed to architecture modifications, detailed design, and documentation related to feature development.",
        "➤ Through this experience, I have acquired a wide range of technical skills, including working with AUTOSAR stacks such as diagnostic, communication, low-level driver development, memory management and register manipulation. Additionally, I gained hands-on expertise in flashing over CAN, Ethernet, and FOTA (Firmware Over-the-Air) protocols, further enhancing my understanding of automotive software development and communication protocols."
      ]
    },
    {
      role: "Sql - .NET Employes Management Appication",
      company: "Personal Project",
      location: "Remote",
      years: "Feb 2021 – Apr 2021",
      bullets: [
        "➤ In this project, a C# .NET application was implemented to process a database, with a table related to employees of a company.",
        "╰┈➤ C# WinForms; Oracle SQL 11G; OleDbProvider; CrystalReports; etc...",
        "╰┈➤ Add Employees to the database",
        "╰┈➤ Display employees from the database",
        "╰┈➤ Delete Employees from the database",
        "╰┈➤ Search for an employee by name",
        "╰┈➤ Calculate necessary data for hiring (Tax, Social Security, Health Insurance, Gross Salary, etc.)",
        "╰┈➤ Update employee data",
        "╰┈➤ Modify the percentages for Tax, Social Security, and/or Health Insurance",
        "╰┈➤ Display Payslip",
        "╰┈➤ Display Salary Slips for all employees or for a specific searched employee",
      ]
    }
  ],
  education: [
    {
      school: "Politehnica University of Timisoara",
      degree: "Master Degree — Automatics and Computers Science",
      years: "2021 – 2023",
      location: "Timisoara"
    },
    {
      school: "Politehnica University of Timisoara",
      degree: "Bachelor Degree — Automatics and Computers Science",
      years: "2017 – 2021",
      location: "Timisoara"
    },
    {
      school: "National College 'Traian Doda'",
      degree: "High School Diploma — Mathematics-Informatics, Intensive Informatics",
      years: "2017",
      location: "Caransebes"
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
      name: "No Company - Freelancer"
    },
    alumniOf: cvData.education.map(ed => ({
      "@type": "CollegeOrUniversity",
      name: ed.school,
      address: ed.location
    })),
    knowsAbout: cvData.skills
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

            <div>
              <h2 className="text-lg font-semibold text-black">Skills</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {cvData.skills.map(s => (
                  <span
                    key={s}
                    className="px-3 py-1 rounded border border-dark-700/60 bg-[royalblue] text-white text-sm"
                  >
                    {s}
                  </span>
                ))}
              </div>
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

            <h2 className="text-lg font-semibold text-black">Education</h2>
            <div className="grid gap-3">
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
