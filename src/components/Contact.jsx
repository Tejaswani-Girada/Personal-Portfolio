import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact">
      <h2>Contact Me</h2>

      <div className="social-icons">
        <FaGithub size={35} />
        <FaLinkedin size={35} />
        <FaInstagram size={35} />
      </div>
    </section>
  );
}

export default Contact;