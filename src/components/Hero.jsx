import React from "react";

const Hero = () => {
  return (
    <>
      {/* HERO INTRO */}
      <section className="hero">
        <h1>Muskan Chettri</h1>
        <p>MCA Student | Web Developer</p>

        <div className="hero-buttons">
          <a href="#contact">Contact Me</a>
          <a href="#skills">View Skills</a>
        </div>
      </section>

      {/* ABOUT ME */}
      <section className="section" id="about">
        <h2>About Me</h2>
        <p>
          I am a dedicated and passionate <strong>BCA</strong> graduate, currently pursuing my <strong>MCA</strong>, with strong interests in web development, design, and programming.
          I enjoy exploring new technologies, writing clean and efficient code, and creating thoughtful designs.
          I am eager to contribute to meaningful projects while growing both personally and professionally.
        </p>
      </section>

      {/* SKILLS */}
      <section className="section" id="skills">
        <h2>Skills</h2>
        <div className="skills-grid">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>Java</span>
          <span>Python</span>
          <span>PHP</span>
          <span>SQL</span>
          <span>MySQL</span>
          <span>Data Structures</span>
          <span>Machine Learning</span>
          <span>MS Office</span>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section" id="education">
        <h2>Education</h2>
        <div className="timeline-item">
          <h3>Master of Computer Applications (MCA)</h3>
          <p>Currently Pursuing</p>
        </div>
        <div className="timeline-item">
          <h3>Bachelor of Computer Application (BCA) – 2024</h3>
          <p>Salesian College Sonada (Autonomous)</p>
        </div>
        <div className="timeline-item">
          <h3>WBCHSE – Arts (2021)</h3>
          <p>St. Joseph Girls Higher Secondary School, Kurseong</p>
        </div>
        <div className="timeline-item">
          <h3>WBBSE (2019)</h3>
          <p>St. Joseph Girls Higher Secondary School, Kurseong</p>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section" id="experience">
        <h2>Experience</h2>
        <div className="project">
          <h3>WorkNest – Final Year Project</h3>
          <p>
            WorkNest is a platform developed to connect local professionals
            such as plumbers, maids, and electricians with people seeking
            their services. It includes profile creation, job listings, and
            a review system, available on both web and mobile platforms.
          </p>
        </div>
        <div className="project">
          <h3>Computer Teacher (Java)</h3>
          <p>
            Worked as a Java Computer Teacher for Classes 7 to 10 at
            St. Anthony’s Girls School (ICSE), teaching Java fundamentals,
            loops, problem-solving, and conducting hands-on lab sessions.
          </p>
        </div>
      </section>

      {/* POSITION OF RESPONSIBILITY */}
      <section className="section" id="responsibility">
        <h2>Positions of Responsibility</h2>
        <ul>
          <li>Class Representative (CR)</li>
          <li>Event Design Coordinator</li>
          <li>NCC Senior Cadet Instructor</li>
        </ul>
      </section>
  {/* ACHIEVEMENTS */}
      <section className="section" id="achievements">
  <h2>Achievements</h2>
  <ul>
    <li>Awarded for 100% Attendance.</li>
    <li>
      Awarded <strong>“Best NCC Cadet – Discipline”</strong> for maintaining
      high standards of discipline and commitment.
    </li>
    <li>
      Achieved <strong>NCC ‘B’ and ‘C’ Certificates</strong> with Grade B in both.
    </li>
    <li>
      Secured <strong>1st Place</strong> in Technokrat events – Sci Scape and Junk War.
    </li>
  </ul>
  </section>


      {/* HOBBIES */}
      <section className="section" id="hobbies">
        <h2>Hobbies</h2>
        <p>
          I enjoy doing <strong>crochet</strong>, reading <strong>mangas</strong>, and
          <strong> travelling to new places</strong> to explore different cultures and experiences.
        </p>
      </section>

      {/* CONTACT */}
      <section className="section" id="contact">
        <h2>Contact Me</h2>
        <p>📧 Email: muskan.c25@msu.edi.in</p>
        <p>📞 Phone: +91 7076504702</p>
      </section>
    </>
  );
};

export default Hero;
