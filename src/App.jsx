import './App.css'

function App() {
  const name = "Jesther Costinar";
  const profession = "Full Stack Developer";
  const projects = [
    {
      title: "Project One",
      description: "A web application that does amazing things.",
      link: "#"
    },
    {
      title: "Project Two",
      description: "Another web application that solves problems.",
      link: "#"
    },
    {
      title: "Project Three",
      description: "A mobile app that makes life easier.",
      link: "#"
    }
  ];

  return (
    <div className="App">

      {/* Header Section */}
      <header className='header'>
        <h1>{name}</h1>
        <p>{profession}</p>
        <nav>
          <a href="#">About</a>
          <a href="#">Project</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      {/* About Section */}
      <section id='about' className='about-section'>
        <h2>About Me</h2>
        <p>Hello! I am {name}, and a passionate {profession} and a tecch savy. I have total of 3 years of experience mainly full stack development
          working with different technologies and frameworks to build scalable and efficient web applications.</p>
      </section>

      {/* Projects Section */}
      <section id='projects' className='projects-section'>
        <h2>Projects Section</h2>
        <div className='projects-list'>
          {projects.map((project, index) => (
            <div key={index} className='project-item'>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} target='_blank' rel='noopener noreferrer'>View Project</a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id='contact' className='contact-section'>
        <h2>Contant Section</h2>
        <p>If you would like to get in touch, feel free to email me at <a href="mailto:jesthercostinar@gmail.com">jesthercostinar@gmail.com</a></p>
      </section>

      <section id='footer' className='footer-section'>
        <p>&copy; 2025 {name}. All rights reserved.</p>
      </section>
    </div>
  )
}

export default App
