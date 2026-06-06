const skillCategories = [
  {
    title: "Programming",
    skills: ["Python", "C++"],
  },
  {
    title: "Backend Development",
    skills: ["Java", "Spring Boot", "REST APIs"],
  },
  {
    title: "Core CS",
    skills: [
      "Data Structures & Algorithms",
      "OOP",
      "Operating Systems",
      "Problem Solving",
    ],
  },
  {
    title: "Web Development",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Databases",
    skills: ["SQL", "MySQL", "DBMS"],
  },
  {
    title: "Cloud & Tools",
    skills: [
      "AWS (EC2, S3)",
      "Git",
      "GitHub",
      "VS Code",
      "VirtualBox",
      "Postman",
      "MySQL Workbench",
    ],
  },
  {
    title: "Development Tools",
    skills: ["Maven", "IntelliJ IDEA", "VS Code"],
  },
  {
    title: "Operating System",
    skills: ["Windows"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-accent font-medium text-sm tracking-wide uppercase mb-3">
            Skills
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Technical expertise
          </h2>
          <p className="mt-4 text-slate-600">
            A blend of programming, backend engineering, and modern development tools.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="group p-6 rounded-2xl bg-white border border-violet-100 hover:border-violet-200 hover:shadow-md hover:shadow-violet-100/50 transition-all duration-300"
            >
              <h3 className="text-sm font-semibold text-accent uppercase tracking-wide mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-block px-3 py-1.5 text-sm text-slate-700 bg-accent-light rounded-lg group-hover:bg-violet-100 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
