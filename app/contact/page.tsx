"use client";
import React, { useState } from 'react';
import Footer from '@/components/Footer';
import { motion, type Variants } from 'framer-motion';
import {
  FaFacebookF,
  FaEnvelope,
  FaGlobe,
  FaInstagram,
  FaLinkedinIn,
  FaLocationDot,
  FaPhoneVolume,
  FaPaperPlane,
  FaWhatsapp,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';

const revealContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const slideIn: Variants = {
  hidden: { opacity: 0, x: 36 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

const ContactSection = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    projectType: '',
    message: ''
  });

  const [errors, setErrors] = useState({
    email: '',
    firstName: '',
    lastName: ''
  });

  const socialLinks = [
    { icon: FaFacebookF, color: 'text-[#1877F2]', label: 'Facebook', url: 'https://www.facebook.com/thestackly/' },
    { icon: FaYoutube,   color: 'text-[#FF0000]', label: 'YouTube',  url: 'https://www.youtube.com/@TheStackly' },
    { icon: FaInstagram, color: 'text-[#E4405F]', label: 'Instagram',url: 'https://www.instagram.com/the_stackly' },
    { icon: FaLinkedinIn,color: 'text-[#0A66C2]', label: 'LinkedIn', url: 'https://in.linkedin.com/company/the-stackly' },
    { icon: FaXTwitter,  color: 'text-black',     label: 'X',        url: 'https://x.com/The_Stackly' },
    { icon: FaGlobe,     color: 'text-[#06224C]', label: 'Website',  url: 'https://www.thestackly.com/' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    if (name === 'firstName' || name === 'lastName') {
      const onlyLetters = value.replace(/[^A-Za-z]/g, '');
      setFormData({ ...formData, [name]: onlyLetters });
      return;
    }

    setFormData({ ...formData, [name]: value });

    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (value && !emailRegex.test(value)) {
        setErrors({ ...errors, email: 'Please type in valid format (e.g: ranade@gmail.com)' });
      } else {
        setErrors({ ...errors, email: '' });
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!errors.email && formData.email) {
      alert("Message Sent Successfully!");
    }
  };

  return (
    <main className="site-page flex min-h-screen flex-col bg-[#FFF1F2]">

      {/* ── 200% zoom fixes ─────────────────────────────────────────────── */}
      <style>{`
        /* Hard-stop horizontal overflow at every level */
        .c-root, .c-root *, .c-root *::before, .c-root *::after {
          box-sizing: border-box;
          max-width: 100%;
        }
        .c-root { overflow-x: hidden; width: 100%; }

        /* Break long text (email, address) instead of overflowing */
        .c-break {
          overflow-wrap: break-word;
          word-break: break-word;
          hyphens: auto;
          min-width: 0;
        }

        /* ── 200% zoom on mobile: effective viewport ≈ 180–400px ──── */
        @media (max-width: 400px) {

          /* Section padding */
          .c-section {
            padding-left: 0.625rem !important;
            padding-right: 0.625rem !important;
            padding-top: 1.25rem !important;
            padding-bottom: 1.25rem !important;
          }

          /* Heading scales with viewport width */
          .c-heading {
            font-size: clamp(1.3rem, 7.5vw, 2rem) !important;
            line-height: 1.15 !important;
          }

          /* Sub-heading */
          .c-subheading {
            font-size: clamp(0.75rem, 4vw, 1rem) !important;
          }

          /* Info row: shrink icon, allow row to wrap */
          .c-info-icon {
            width: 2.25rem !important;
            height: 2.25rem !important;
            flex-shrink: 0 !important;
          }
          .c-info-icon svg { font-size: 1rem !important; }

          /* Info text */
          .c-info-text {
            font-size: clamp(0.65rem, 3.5vw, 0.875rem) !important;
          }

          /* Social icons: slightly smaller so all 6 stay in frame */
          .c-social-icon {
            width: 1.875rem !important;
            height: 1.875rem !important;
            flex-shrink: 0 !important;
          }
          .c-social-icon svg { font-size: 0.8rem !important; }

          /* Form card: tight padding */
          .c-form-card {
            padding: 0.875rem !important;
            border-radius: 1.25rem !important;
          }

          /* Name grid: always 1 column */
          .c-name-grid {
            grid-template-columns: 1fr !important;
            gap: 0.625rem !important;
          }

          /* All inputs: 16px stops iOS from zooming in on focus */
          .c-input {
            font-size: 16px !important;
            padding: 0.55rem 0.75rem !important;
          }

          /* Submit button */
          .c-submit {
            padding-top: 0.75rem !important;
            padding-bottom: 0.75rem !important;
            font-size: 0.6rem !important;
            letter-spacing: 0.1em !important;
            gap: 0.5rem !important;
          }

          /* Reduce space-y inside form */
          .c-form { row-gap: 0.75rem !important; }

          /* Label tracking */
          .c-label {
            font-size: 0.55rem !important;
            letter-spacing: 0.1em !important;
          }
        }

        /* ── 401–640px: single-column names, tighter padding ─────── */
        @media (min-width: 401px) and (max-width: 640px) {
          .c-name-grid {
            grid-template-columns: 1fr !important;
          }
          .c-section {
            padding-left: 1rem !important;
            padding-right: 1rem !important;
          }
        }
      `}</style>

      <motion.section
        id="contact"
        className="c-root c-section relative w-full overflow-hidden px-2 py-8 sm:px-8 md:py-14 lg:px-14"
        variants={revealContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Decorative blob */}
        <motion.div
          className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-blue-300/20 blur-3xl"
          animate={{ scale: [1, 1.12, 1], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-8 lg:flex-row lg:gap-16">

          {/* ── LEFT COLUMN ──────────────────────────────────────────────── */}
          <motion.div
            className="c-root flex w-full flex-col justify-center space-y-6 lg:w-5/12"
            variants={revealContainer}
          >
            {/* Heading block */}
            <motion.div className="space-y-3" variants={fadeUp}>
              <div className="flex items-center gap-2 font-black text-[#06224C]">
                <FaPhoneVolume className="flex-shrink-0 text-xl" aria-hidden="true" />
                <span className="text-xs uppercase tracking-[0.2em]">Contact</span>
              </div>

              {/* CHANGE: added c-heading + c-break classes */}
              <h2 className="c-heading c-break text-3xl font-black leading-[1.1] tracking-tight text-[#06224C] sm:text-4xl md:text-5xl">
                Let&apos;s Get In Touch.
              </h2>

              {/* CHANGE: added c-subheading + c-break */}
              <p className="c-subheading c-break text-base font-medium text-gray-600 sm:text-lg">
                Or simply reach out directly to
              </p>
            </motion.div>

            {/* Info rows */}
            <motion.div className="c-root space-y-5" variants={revealContainer}>

              {/* Email — CHANGE: removed truncate, added c-break */}
              <motion.div className="flex items-start gap-3" variants={fadeUp} whileHover={{ x: 6 }}>
                <div className="c-info-icon flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                  <FaEnvelope className="text-2xl text-[#EA4335]" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-purple-600">Email</p>
                  {/* CHANGE: c-break + c-info-text instead of truncate */}
                  <p className="c-break c-info-text text-sm font-bold text-[#06224C]">
                    thestackly@gmail.com
                  </p>
                </div>
              </motion.div>

              {/* Location — CHANGE: removed max-w-[300px], added c-break */}
              <motion.div className="flex items-start gap-3" variants={fadeUp} whileHover={{ x: 6 }}>
                <div className="c-info-icon flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                  <FaLocationDot className="text-2xl text-[#EA4335]" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-purple-600">Location</p>
                  <p className="c-break c-info-text text-xs font-bold leading-relaxed text-[#06224C] sm:text-sm">
                    MMR Complex, Chinna Thirupathi, Salem, Tamil Nadu 636008.
                  </p>
                </div>
              </motion.div>

              {/* WhatsApp */}
              <motion.div className="flex items-start gap-3" variants={fadeUp} whileHover={{ x: 6 }}>
                <div className="c-info-icon flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                  <FaWhatsapp className="text-2xl text-[#25D366]" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-purple-600">Whatsapp</p>
                  <p className="c-break c-info-text text-sm font-bold text-[#06224C]">
                    +91 7010792745
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Social links — CHANGE: gap-2 + c-social-icon for tighter fit */}
            <motion.div className="c-root pt-2" variants={fadeUp}>
              <p className="mb-3 text-[10px] font-black uppercase tracking-widest text-purple-600">
                Social Media hereby :
              </p>
              {/* CHANGE: gap-2 instead of gap-3 so icons fit at 200% zoom */}
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      whileHover={{ scale: 1.12 }}
                      className="c-social-icon flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-gray-100 bg-white shadow-md transition-all sm:h-11 sm:w-11"
                    >
                      <Icon className={`${social.color} text-base`} aria-hidden="true" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* ── RIGHT COLUMN: Form Card ───────────────────────────────────── */}
          <motion.div
            className="c-form-card c-root relative z-10 w-full rounded-[2.5rem] border border-white bg-white p-5 shadow-2xl sm:p-10 md:p-12 lg:w-7/12"
            variants={slideIn}
            whileHover={{ y: -5, boxShadow: "0 30px 70px rgba(6,34,76,0.16)" }}
            transition={{ duration: 0.25 }}
          >
            <h3 className="c-break mb-1 text-2xl font-black text-[#06224C] sm:text-3xl">
              Send a Message
            </h3>
            <p className="mb-6 text-xs font-bold uppercase tracking-wide text-gray-400 sm:text-sm">
              we will get back to you within 48 hours.
            </p>

            <form onSubmit={handleSubmit} className="c-form flex flex-col gap-4 sm:gap-5">

              {/* Name row — CHANGE: c-name-grid forces 1-col at ≤640px */}
              <div className="c-name-grid grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <label className="c-label block text-[10px] font-black uppercase tracking-widest text-[#06224C]">
                    First Name
                  </label>
                  <input
                    name="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="First Name"
                    required
                    className="c-input w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition-all focus:border-blue-500 focus:bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="c-label block text-[10px] font-black uppercase tracking-widest text-[#06224C]">
                    Last Name
                  </label>
                  <input
                    name="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="Last Name"
                    required
                    className="c-input w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition-all focus:border-blue-500 focus:bg-white"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="c-label block text-[10px] font-black uppercase tracking-widest text-[#06224C]">
                  Email Address
                </label>
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="test@gmail.com"
                  required
                  className={`c-input w-full rounded-xl border bg-gray-50 px-4 py-3 text-sm outline-none transition-all focus:bg-white ${errors.email ? 'border-red-500' : 'border-gray-200 focus:border-blue-400'}`}
                />
                {errors.email && (
                  <p className="c-break mt-1 text-[10px] font-bold text-red-500">{errors.email}</p>
                )}
              </div>

              {/* Project Type */}
              <div className="space-y-1">
                <label className="c-label block text-[10px] font-black uppercase tracking-widest text-[#06224C]">
                  Project Type
                </label>
                <div className="relative">
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    required
                    className="c-input w-full cursor-pointer appearance-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 pr-10 text-sm outline-none transition-all focus:border-blue-400 focus:bg-white"
                  >
                    <option value="" disabled>Select a project type</option>
                    <option value="ecommerce">E-commerce Website</option>
                    <option value="portfolio">Portfolio Design</option>
                    <option value="landing">Landing Page</option>
                    <option value="business">Business Corporate</option>
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-600">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1">
                <label className="c-label block text-[10px] font-black uppercase tracking-widest text-[#06224C]">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project..."
                  className="c-input w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition-all focus:border-blue-400 focus:bg-white"
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                className="c-submit flex w-full items-center justify-center gap-3 rounded-2xl bg-[#06224C] py-4 text-xs font-black uppercase tracking-[0.2em] text-white shadow-lg transition-all hover:bg-blue-900"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message <FaPaperPlane className="text-[10px]" aria-hidden="true" />
              </motion.button>
            </form>
          </motion.div>

        </div>
      </motion.section>

      <Footer />
    </main>
  );
};

export default ContactSection;