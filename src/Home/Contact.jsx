import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css"; // هنربط ملف CSS

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_hob0ngg", "template_nav2gdo", form.current, {
        publicKey: "b10TeQHvOmoqCFJOT",
      })
      .then(
        () => {
          console.log("SUCCESS!");
        },
        (error) => {
          console.log("FAILED...", error.text);
        }
      );

    e.target.reset();
  };

  return (
    <div className="contact-container" id="contact">
      <h2>📩 Get in Touch</h2>
      <form ref={form} onSubmit={sendEmail} className="contact-form">
        <label>Name</label>
        <input type="text" name="user_name" placeholder="Enter your name" />

        <label>Email</label>
        <input type="email" name="user_email" placeholder="Enter your email" />

        <label>Message</label>
        <textarea name="message" placeholder="Write your message here..." />

        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default Contact;
