function Contact() {
  return (
    <div className="contact">
      <h1>Contact Me</h1>

      <p>If you’d like to reach out, feel free to contact me through email or Instagram!</p>

      <div className="contact-links">
        <p>
          Email:{" "}
          <a href="mailto:ab296406@ucf.edu">
            ab296406@ucf.edu
          </a>
        </p>

        <p>
          Instagram:{" "}
          <a
            href="https://instagram.com/abby.rs_"
            target="_blank"
            rel="noreferrer"
          >
            @abby.rs_
          </a>
        </p>
      </div>
    </div>
  );
}

export default Contact;
