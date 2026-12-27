"use client";

import React, { useState, FormEvent, ChangeEvent } from "react";
import emailjs from "@emailjs/browser";

const Contact: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [messageSent, setMessageSent] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessageSent(false);

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setLoading(false);
      setError("Please fill out your name, email, and message.");
      return;
    }

    emailjs
      .send(
        "service_ayae2bd",
        "template_6cpf7st",
        {
          from_name: form.name,
          to_name: "Kaushik Anand",
          from_email: form.email,
          to_email: "kaushikanand1724@gmail.com",
          message: form.message,
        },
        "hid8kaMsapSy8X5rc"
      )
      .then(
        () => {
          setLoading(false);
          setMessageSent(true);
          setForm({
            name: "",
            email: "",
            message: "",
          });
        },
        (err) => {
          setLoading(false);
          console.error(err);
          setError("Something went wrong while sending your message. Please try again.");
        }
      );
  };

  return (
    <section
      className="py-16 md:py-20 px-4 md:px-10 w-full max-w-4xl mx-auto z-[30]"
      id="contact"
    >
      <h2 className="text-center text-3xl md:text-5xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-10">
        Let Us Work Together.
      </h2>
      <form
        className="w-full max-w-2xl bg-[#09041d]/80 backdrop-blur-sm border border-[#2A0E61] rounded-xl p-6 sm:p-8 mx-auto relative z-30 shadow-xl"
        onSubmit={handleSubmit}
        method="post"
      >
        <h3 className="text-lg md:text-2xl font-bold mb-6 text-violet-300">
          Get in Touch
        </h3>
        {error && (
          <p role="alert" className="text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-2.5 text-sm mb-4">
            {error}
          </p>
        )}
        {messageSent && (
          <p role="status" className="text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-4 py-2.5 text-sm mb-4">
            Message sent! I&apos;ll get back to you soon.
          </p>
        )}
        <div className="mb-5">
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-gray-300 mb-1.5"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Your name"
            name="name"
            required
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-2.5 md:py-3 text-base placeholder-gray-500 bg-[#030014]/70 border border-[#2A0E61] focus:border-[#7042f8] focus:outline-none rounded-lg text-white transition-colors"
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-gray-300 mb-1.5"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            name="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-4 py-2.5 md:py-3 text-base placeholder-gray-500 bg-[#030014]/70 border border-[#2A0E61] focus:border-[#7042f8] focus:outline-none rounded-lg text-white transition-colors"
          />
        </div>
        <div className="mb-6">
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-gray-300 mb-1.5"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            placeholder="Tell me about your project or opportunity..."
            name="message"
            required
            value={form.message}
            onChange={handleChange}
            rows={5}
            className="w-full px-4 py-2.5 md:py-3 text-base placeholder-gray-500 bg-[#030014]/70 border border-[#2A0E61] focus:border-[#7042f8] focus:outline-none rounded-lg text-white transition-colors resize-y"
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 px-6 py-3 text-base font-semibold text-white bg-[#7042f8]/30 hover:bg-[#7042f8]/50 disabled:opacity-60 border border-[#7042f88b] rounded-lg transition-colors"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
          <a
            href="/Kaushik_Anand_Resume.pdf"
            download
            className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-gray-100 bg-[#0f0a2a] hover:bg-[#7042f8]/30 rounded-lg border border-[#7042f88b] transition-colors"
          >
            Download CV
          </a>
        </div>
      </form>
    </section>
  );
};

export default Contact;
