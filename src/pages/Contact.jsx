
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    alert("Thank you for contacting WeatherNow!");

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  }

  return (
    <main className="page-container">
      <h1>Contact Us</h1>

      <p>
        Have questions or suggestions? Send us a message.
      </p>

      <form
        className="contact-form"
        onSubmit={handleSubmit}
      >
        <label htmlFor="name">Full Name</label>

        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email Address</label>

        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="message">Message</label>

        <textarea
          id="message"
          name="message"
          placeholder="Write your message..."
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Send Message
        </button>
      </form>
    </main>
  );
}

export default Contact;
