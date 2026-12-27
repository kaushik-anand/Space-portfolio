"use client";

import React, { useState, FormEvent, ChangeEvent } from "react";
import emailjs from "@emailjs/browser";
import { Socials } from "@/constants/index";
import Image from "next/image";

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
          to_email: "k@havvok.in",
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
          setError(
            "Something went wrong while sending your message. Please try again or email k@havvok.in."
          );
        }
      );
  };

  return (
    <section
      className="py-14 md:py-20 px-4 md:px-10 w-full max-w-4xl mx-auto z-[20]"
      id="contact"
    >
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 mb-4">
          Let&apos;s Talk
        </h2>
        <p className="text-base md:text-lg text-gray-300 max-w-xl mx-auto">
          Open to conversations with founders, creators, partners and press.
        </p>
        <a
          href="mailto:k@havvok.in"
          className="inline-block mt-3 text-base md:text-lg font-medium text-cyan-300 hover:text-cyan-200 underline underline-offset-4 transition-colors"
        >
          k@havvok.in
        </a>
        <div className="flex items-center justify-center gap-5 mt-5">
          {Socials.map((social) => (
            <a
              key={social.name}
              href={social.URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gray-200 hover:text-cyan-300 transition-colors"
            >
              <Image
                src={social.src}
                alt={social.name}
                width={18}
                height={18}
                className={social.invert ? "brightness-0 invert" : ""}
              />
              <span>{social.name}</span>
            </a>
          ))}
        </div>
      </div>

      <form
        className="w-full max-w-2xl bg-[#09041d]/80 backdrop-blur-sm border border-[#2A0E61] rounded-xl p-6 sm:p-8 mx-auto relative z-30 shadow-xl"
        onSubmit={handleSubmit}
        method="post"
      >
        {error && (
          <p
            role="alert"
            className="text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-2.5 text-sm mb-4"
          >
            {error}
          </p>
        )}
        {messageSent && (
          <p
            role="status"
            className="text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 rounded-lg px-4 py-2.5 text-sm mb-4"
          >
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
            placeholder="Your message..."
            name="message"
            required
            value={form.message}
            onChange={handleChange}
            rows={5}
            className="w-full px-4 py-2.5 md:py-3 text-base placeholder-gray-500 bg-[#030014]/70 border border-[#2A0E61] focus:border-[#7042f8] focus:outline-none rounded-lg text-white transition-colors resize-y"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 text-base font-semibold text-white bg-[#7042f8]/30 hover:bg-[#7042f8]/50 disabled:opacity-60 border border-[#7042f88b] rounded-lg transition-colors"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </section>
  );
};

export default Contact;
