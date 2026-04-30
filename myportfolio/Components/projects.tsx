import styles from '../styles/project.module.css' 

const projects = [
  {
    title: "Blog Application",
    tech: "React, Django, JWT, PostgreSQL",
    desc: "Full-stack blog platform with authentication and Docker deployment",
    link: "https://github.com/Shaunak0423/My-Blogs-",
  },
  {
    title: "Expense Tracker",
    tech: "Next.js, Node.js, JWT, Mongodb Compass",
    desc: "Full-stack blog platform with authentication and Docker deployment",
    link: "https://github.com/Shaunak0423/Expense-Teacker",
  },
  // {
  //   title: "Blog Application",
  //   tech: "React, Django, JWT, PostgreSQL",
  //   desc: "Full-stack blog platform with authentication and Docker deployment",
  //   link: "https://github.com/Shaunak0423/My-Blogs-",
  // },
  // {
  //   title: "Blog Application",
  //   tech: "React, Django, JWT, PostgreSQL",
  //   desc: "Full-stack blog platform with authentication and Docker deployment",
  //   link: "https://github.com/Shaunak0423/My-Blogs-",
  // },
];

export default function Projects() {
  return (
    <section id="projects" className={styles.projectSection}>
      <div className={styles.projectSection_container}>
      <h2 className={styles.projectSection_title}>Projects</h2>

      <div className={styles.projectSection_grid}>
        {projects.map((p, i) => (
          <div
            key={i}
            className={styles.project_card}
          >
            <h3 className={styles.projectTitle}>{p.title}</h3>
            <p className={styles.projectDescription}> {p.desc} </p>
            <p className={styles.projectTech}> {p.tech} </p>

            <a
              href={p.link}
              className={styles.projectLink}
              target="_blank"
            >
              View Code →
            </a>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}