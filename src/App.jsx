
import { useEffect, useState } from 'react'
import './App.css'
import Admin from './Admin'

const expertise = [
  {
    number: '01',
    title: 'IT Infrastructure',
    description: 'Technology infrastructure, enterprise systems, servers and virtualization.'
  },
  {
    number: '02',
    title: 'Managed IT Services',
    description: 'Reliable IT operations, technical support and managed technology solutions.'
  },
  {
    number: '03',
    title: 'Cybersecurity',
    description: 'Network security, infrastructure protection and digital risk awareness.'
  },
  {
    number: '04',
    title: 'Digital Marketing',
    description: 'Digital growth strategies, online visibility and business development.'
  },
  {
    number: '05',
    title: 'E-commerce',
    description: 'Online business models, product commerce and dropshipping ventures.'
  },
  {
    number: '06',
    title: 'SaaS & Innovation',
    description: 'Exploring software products and scalable technology-driven opportunities.'
  }
]

const ventures = [
  {
    number: '01',
    name: 'VTechEdge',
    category: 'IT & Technology Services',
    description: 'Technology-focused services designed to help businesses strengthen their digital capabilities.'
  },
  {
    number: '02',
    name: 'VTech Secure',
    category: 'Managed IT & Security',
    description: 'Managed IT services, network infrastructure and security-focused technology solutions.'
  },
  {
    number: '03',
    name: 'E-commerce Ventures',
    category: 'Digital Commerce',
    description: 'Online commerce initiatives focused on IT hardware, accessories and digital retail opportunities.'
  }
]

function App() {
  const [publishedData, setPublishedData] = useState(null)

  useEffect(() => {
    fetch("https://hardik-portfolio-d1ma.onrender.com/api/portfolio")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not retrieve portfolio content.")
        }
        return response.json()
      })
      .then((result) => {
        if (result.success) {
          setPublishedData(result.data || {})
        }
      })
      .catch((error) => {
        console.error("Portfolio API error:", error)
      })
  }, [])

  // Display admin dashboard on /admin
  if (window.location.pathname === '/admin') {
    return <Admin />
  }

  const hero = publishedData?.["Hero / Banner"] || {}
  const about = publishedData?.["About Hardik"] || {}
  const expertiseData = publishedData?.["Area of Expertise"] || {}
  const venturesData = publishedData?.["Business Ventures"] || {}
  const experienceData = publishedData?.["Professional Journey"] || {}
  const educationData = publishedData?.Education || {}
  const contact = publishedData?.Contact || {}
  const headerFooter = publishedData?.["Header & Footer"] || {}

  const displayedExpertise = expertiseData.items?.length
    ? expertiseData.items.map((item, index) => ({
        ...expertise[index],
        ...item,
        number: String(index + 1).padStart(2, "0"),
        title: item.title || expertise[index]?.title || "",
        description: item.description || expertise[index]?.description || ""
      }))
    : expertise

  const displayedVentures = venturesData.items?.length
    ? venturesData.items.map((item, index) => ({
        ...ventures[index],
        ...item,
        number: String(index + 1).padStart(2, "0"),
        name: item.name || ventures[index]?.name || "",
        category: item.category || ventures[index]?.category || "",
        description: item.description || ventures[index]?.description || ""
      }))
    : ventures

  const displayedExperience = (experienceData.items || []).filter(
    (item) => item.role || item.organization || item.period || item.description
  )

  const displayedEducation = (educationData.items || []).filter(
    (item) => item.qualification || item.institution || item.period || item.description
  )

  const linkedin = contact.linkedin || "https://www.linkedin.com/in/hardikkumar-vyas/"

  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">
          {headerFooter.headerText || "HV"}<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#expertise">Expertise</a>
          <a href="#ventures">Ventures</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="welcome">
            {hero.subtitle || "ENTREPRENEUR • BUSINESS LEADER • TECHNOLOGY"}
          </p>

          <h1>
            {hero.heading || (
              <>
                Building Businesses.
                <br />
                <span>Creating Opportunities.</span>
              </>
            )}
          </h1>

          <p className="description">
            {hero.description ||
              "I'm Hardik Vyas — an entrepreneur and technology professional passionate about building businesses, exploring innovation and creating meaningful digital opportunities."}
          </p>

          <div className="hero-buttons">
            <a
              href={hero.buttonLink || "#ventures"}
              className="btn primary"
            >
              {hero.buttonText || "Explore My Ventures"}
            </a>

            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn secondary"
            >
              Connect on LinkedIn ↗
            </a>
          </div>

          <div className="hero-note">
            <span className="gold-dot"></span>
            Technology · Entrepreneurship · Business Growth
          </div>
        </div>

        <div className="hero-image">
          {hero.bannerImage ? (
            <img
              src={hero.bannerImage}
              alt="Hardik Vyas"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "50%"
              }}
            />
          ) : (
            <div className="profile-circle executive-circle">
              <span>HV</span>
            </div>
          )}

          <div className="floating-card">
            <span>FOCUS</span>
            <strong>Business & Innovation</strong>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section intro-section" id="about">
        <p className="section-label">01 / ABOUT ME</p>

        <h2>
          {about.heading || "Where Technology Meets Entrepreneurship"}
        </h2>

        <p>
          {about.introduction ||
            "Hardik Vyas brings together technical understanding, business thinking and an entrepreneurial mindset. His professional journey spans IT infrastructure, enterprise technology and multiple business ventures."}
        </p>

        <p className="intro-extra">
          {about.biography ||
            "From technology services and managed IT operations to e-commerce and digital business models, his focus is on identifying opportunities and building solutions that create long-term value."}
        </p>

        {about.aboutImage && (
          <img
            src={about.aboutImage}
            alt="About Hardik Vyas"
            style={{
              maxWidth: "100%",
              height: "auto",
              objectFit: "cover"
            }}
          />
        )}

        {about.additionalImage && (
          <img
            src={about.additionalImage}
            alt="Additional photograph of Hardik Vyas"
            style={{
              maxWidth: "100%",
              height: "auto",
              objectFit: "cover"
            }}
          />
        )}
      </section>

      {/* EXPERTISE */}
      <section className="section" id="expertise">
        <p className="section-label">02 / AREAS OF EXPERTISE</p>
        <h2>Business & Technology</h2>

        <p>
          A multidisciplinary approach to modern business
          and technology.
        </p>

        <div className="skills-grid expertise-grid">
          {displayedExpertise.map((item) => (
            <div className="skill-card expertise-card" key={item.number}>
              <span className="card-number">{item.number}</span>

              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    maxWidth: "100%",
                    height: "auto",
                    objectFit: "cover"
                  }}
                />
              )}

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BUSINESS VENTURES */}
      <section className="section ventures-section" id="ventures">
        <p className="section-label">03 / BUSINESS PORTFOLIO</p>
        <h2>Ventures & Business Initiatives</h2>

        <p>
          Building opportunities across technology services,
          managed IT and digital commerce.
        </p>

        <div className="projects-grid ventures-grid">
          {displayedVentures.map((venture) => (
            <div className="project-card venture-card" key={venture.number}>
              <span className="card-number">{venture.number}</span>

              <p className="venture-category">{venture.category}</p>

              {venture.logo && (
                <img
                  src={venture.logo}
                  alt={`${venture.name} logo`}
                  style={{
                    maxWidth: "120px",
                    maxHeight: "80px",
                    objectFit: "contain"
                  }}
                />
              )}

              {venture.image && (
                <img
                  src={venture.image}
                  alt={venture.name}
                  style={{
                    maxWidth: "100%",
                    height: "auto",
                    objectFit: "cover"
                  }}
                />
              )}

              <h3>{venture.name}</h3>
              <p>{venture.description}</p>

              {venture.website ? (
                <a
                  href={venture.website}
                  target="_blank"
                  rel="noreferrer"
                  className="venture-link"
                >
                  Visit Website ↗
                </a>
              ) : (
                <span className="venture-link">Business Venture ↗</span>
              )}
            </div>
          ))}
        </div>

        <p className="venture-note">
          More business ventures and company profiles coming soon.
        </p>
      </section>

      {/* EXPERIENCE */}
      <section className="section" id="experience">
        <p className="section-label">04 / PROFESSIONAL JOURNEY</p>
        <h2>Experience & Perspective</h2>

        {displayedExperience.length > 0 ? (
          displayedExperience.map((item, index) => (
            <div className="experience-card" key={index}>
              <div>
                <span className="experience-label">
                  PROFESSIONAL EXPERIENCE
                </span>

                <h3>{item.role || "Professional Role"}</h3>

                <p>{item.description || ""}</p>
              </div>

              <div className="experience-side">
                <span>{item.period || ""}</span>
                <p>{item.organization || ""}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="experience-card">
            <div>
              <span className="experience-label">
                PROFESSIONAL EXPOSURE
              </span>

              <h3>Enterprise Technology Environment</h3>

              <p>
                Professional experience associated with enterprise
                IT infrastructure and technology operations,
                including a LinkedIn-listed association with
                SUN PHARMA.
              </p>
            </div>

            <div className="experience-side">
              <span>12+</span>
              <p>Years of IT experience</p>
              <small>As stated in the matching LinkedIn profile</small>
            </div>
          </div>
        )}
      </section>

      {/* EDUCATION */}
      <section className="section" id="education">
        <p className="section-label">05 / EDUCATION</p>
        <h2>Academic Background</h2>

        {displayedEducation.length > 0 ? (
          displayedEducation.map((item, index) => (
            <div className="education-card" key={index}>
              <span className="card-number">EDUCATION</span>

              <h3>{item.qualification || "Qualification"}</h3>

              <p>{item.institution || ""}</p>
              <p>{item.period || ""}</p>
              <p>{item.description || ""}</p>
            </div>
          ))
        ) : (
          <div className="education-card">
            <span className="card-number">EDUCATION</span>

            <h3>Business & Technology Education</h3>

            <p>
              Academic qualifications to be added after
              confirming the exact degree and institution.
            </p>
          </div>
        )}
      </section>

      {/* CONTACT */}
      <section className="section contact" id="contact">
        <p className="section-label">06 / LET'S CONNECT</p>

        <h2>{contact.heading || "Let's Build Something Meaningful."}</h2>

        <p>
          {contact.message ||
            "Interested in business opportunities, technology collaborations or exploring new ventures? Let's connect."}
        </p>

        {contact.email && (
          <p>
            Email: <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        )}

        {contact.phone && (
          <p>
            Phone: <a href={`tel:${contact.phone}`}>{contact.phone}</a>
          </p>
        )}

        {contact.location && <p>{contact.location}</p>}

        <a
          href={linkedin}
          target="_blank"
          rel="noreferrer"
          className="btn primary"
        >
          Connect With Hardik ↗
        </a>

        {contact.instagram && (
          <p>
            <a href={contact.instagram} target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
          </p>
        )}

        {contact.facebook && (
          <p>
            <a href={contact.facebook} target="_blank" rel="noreferrer">
              Facebook ↗
            </a>
          </p>
        )}

        {contact.otherLink && (
          <p>
            <a href={contact.otherLink} target="_blank" rel="noreferrer">
              More Links ↗
            </a>
          </p>
        )}
      </section>

      {/* FOOTER */}
      <footer>
        <p>
          {headerFooter.footerText || "© 2026 Hardik Vyas. All Rights Reserved."}
        </p>

        <a href="#home">Back to top ↑</a>
      </footer>

    </div>
  )
}

export default App
