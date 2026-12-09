
"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch("https://aurelia-residences-p0gy.onrender.com/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setStatus("Your viewing request has been sent!");
      setForm({
        name: "",
        email: "",
        phone: "",
        date: "",
        message: "",
      });
    } catch (error) {
      setStatus(error.message || "Unable to send. Please try again.");
    }
  };

  return (
    <section className="contact-section" id="contact">
      <p className="eyebrow">GET IN TOUCH</p>
      <h2>Book a Private Viewing.</h2>
      <p className="contact-description">
        Share your details and our team will get in touch.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          type="tel"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <label>Preferred Viewing Date</label>
        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button type="submit">SEND REQUEST ↗</button>

        <p>{status}</p>
      </form>
    </section>
  );
}
