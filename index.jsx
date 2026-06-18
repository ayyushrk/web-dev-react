import { useState } from "react";

const navLinks = ["About", "Projects", "Skills", "Contact"];

const projects = [
  { icon: "🗂️", title: "Personal Portfolio", desc: "My first web page built with plain HTML and CSS from scratch." },
  { icon: "🏗️", title: "Landing Page", desc: "A clean layout using divs, flexbox, and basic CSS styling." },
  { icon: "📬", title: "Contact Form", desc: "An HTML form with validation and alert feedback using JavaScript." },
];

const skills = ["HTML", "CSS", "JavaScript", "React", "Responsive Design", "Git & GitHub"];

export default function Portfolio() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [menuOpen, setMenuOpen] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit() {
    if (!form.name || !form.email || !form.message) {
      alert("Please fill in all fields!");
      return;
    }
    alert(`Message sent!\n\nName: ${form.name}\nEmail: ${form.email}\nMessage: ${form.message}`);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", background: "#f7f6f3", minHeight: "100vh", color: "#1a1a1a" }}>

      {/* NAV */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 40px", background: "#fff", borderBottom: "1px solid #eee", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ fontFamily: "sans-serif", fontSize: 18, fontWeight: 800 }}>Ayush R Kumar.</div>
        <ul style={{ display: "flex", gap: 28, listStyle: "none", margin: 0, padding: 0 }}>
          {navLinks.map(link => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`} style={{ textDecoration: "none", fontSize: 13, fontWeight: 500, color: "#666" }}>
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* HERO */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 420 }}>
        <div style={{ padding: "60px 48px", background: "#1a1a1a", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#f0b429", marginBottom: 16 }}>
            Web Developer
          </div>
          <h1 style={{ fontSize: 48, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1 }}>
            Building the<br /><span style={{ color: "#f0b429" }}>web,</span> one<br />page at a time.
          </h1>
          <p style={{ marginTop: 18, fontSize: 14, color: "#aaa", lineHeight: 1.7, maxWidth: 340 }}>
            Beginner developer learning HTML, CSS & React. Student at NSS College of Engineering, Palakkad.
          </p>
          <a href="#contact" style={{ marginTop: 28, display: "inline-block", background: "#f0b429", color: "#1a1a1a", fontSize: 13, fontWeight: 600, padding: "10px 22px", borderRadius: 4, textDecoration: "none", width: "fit-content" }}>
            Say hello →
          </a>
        </div>
        <div style={{ background: "#f0b429", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80 }}>
          👋
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "60px 24px", display: "flex", flexDirection: "column", gap: 60 }}>

        {/* ABOUT */}
        <section id="about">
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#aaa", marginBottom: 20 }}>About Me</div>
          <h2 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 14 }}>Who I am</h2>
          <p style={{ fontSize: 15, lineHeight: 1.75, color: "#444", maxWidth: 600 }}>
            I'm a beginner web developer currently learning HTML, CSS, and JavaScript. I enjoy building clean, functional pages from scratch. I'm a student at NSS College of Engineering, Palakkad.
          </p>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#aaa", marginBottom: 20 }}>Work</div>
          <h2 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 20 }}>Projects</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {projects.map(p => (
              <div key={p.title} style={{ background: "#fff", border: "1px solid #e8e8e8", borderRadius: 8, padding: 24 }}>
                <div style={{ fontSize: 28, marginBottom: 14 }}>{p.icon}</div>
                <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>{p.title}</div>
                <p style={{ fontSize: 12, color: "#888", lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#aaa", marginBottom: 20 }}>Skills</div>
          <h2 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 20 }}>What I know</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {skills.map(s => (
              <span key={s} style={{
                background: ["HTML", "CSS"].includes(s) ? "#1a1a1a" : "#fff",
                color: ["HTML", "CSS"].includes(s) ? "#fff" : "#333",
                border: "1.5px solid #e8e8e8",
                fontSize: 12, fontWeight: 500,
                padding: "6px 16px", borderRadius: 100
              }}>
                {s}
              </span>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2, textTransform: "uppercase", color: "#aaa", marginBottom: 20 }}>Contact</div>
          <h2 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 20 }}>Get in touch</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" style={inputStyle} />
            <input name="email" value={form.email} onChange={handleChange} placeholder="Your email" style={inputStyle} />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your message..." style={{ ...inputStyle, gridColumn: "1 / -1", height: 110, resize: "vertical" }} />
            <button onClick={handleSubmit} style={{ gridColumn: "1 / -1", background: "#1a1a1a", color: "#fff", border: "none", padding: "13px 28px", borderRadius: 6, fontSize: 13, fontWeight: 600, cursor: "pointer", marginTop: 4 }}>
              Send Message
            </button>
          </div>
        </section>

      </div>

      <footer style={{ textAlign: "center", padding: 24, fontSize: 12, color: "#bbb", borderTop: "1px solid #eee" }}>
        Made with HTML, CSS & React · Ayush R Kumar
      </footer>

    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px 14px",
  border: "1.5px solid #e8e8e8",
  borderRadius: 6,
  fontFamily: "'Inter', sans-serif",
  fontSize: 13,
  background: "#fff",
  outline: "none",
  color: "#1a1a1a",
};
