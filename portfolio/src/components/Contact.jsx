import { useState } from "react";
import { MdEmail, MdSend } from "react-icons/md";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: "YOUR_WEB3FORMS_ACCESS_KEY",
          ...formData,
        }),
      });
      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="py-20 px-6 bg-black dark:bg-white text-white dark:text-black text-center"
    >
      <h2 className="text-5xl font-black mb-6 text-blue-400">Contact</h2>

      <p className="text-lg mb-12 text-gray-400 dark:text-gray-600 max-w-2xl mx-auto leading-7">
        I am actively seeking opportunities as a Java Full Stack Developer where
        I can apply my skills in Spring Boot, React.js, REST APIs, and MySQL to
        build scalable and secure web applications while continuously growing as
        a software engineer.
      </p>

      <div className="max-w-xl mx-auto text-left">
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-300 dark:text-gray-600 mb-2"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="w-full px-4 py-3 bg-white/5 dark:bg-black/5 border border-white/10 dark:border-black/10 rounded-2xl text-white dark:text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Your Name"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-300 dark:text-gray-600 mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="w-full px-4 py-3 bg-white/5 dark:bg-black/5 border border-white/10 dark:border-black/10 rounded-2xl text-white dark:text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label
              htmlFor="subject"
              className="block text-sm font-medium text-gray-300 dark:text-gray-600 mb-2"
            >
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              required
              className="w-full px-4 py-3 bg-white/5 dark:bg-black/5 border border-white/10 dark:border-black/10 rounded-2xl text-white dark:text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Project Inquiry / Job Opportunity"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-gray-300 dark:text-gray-600 mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              className="w-full px-4 py-3 bg-white/5 dark:bg-black/5 border border-white/10 dark:border-black/10 rounded-2xl text-white dark:text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
              placeholder="Tell me about your project or opportunity..."
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 px-8 py-4 rounded-2xl font-semibold"
          >
            {status === "loading" ? (
              <>
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                Sending...
              </>
            ) : (
              <>
                <MdSend size={20} />
                Send Message
              </>
            )}
          </button>

          {status === "success" && (
            <p className="text-center text-green-400 text-sm mt-4">
              Message sent successfully! I'll get back to you soon.
            </p>
          )}

          {status === "error" && (
            <p className="text-center text-red-400 text-sm mt-4">
              Failed to send message. Please try again or email directly.
            </p>
          )}
        </form>

        <p className="text-center text-gray-500 dark:text-gray-400 text-sm mt-8">
          Or email directly at{" "}
          <a
            href="mailto:dnyaneshwaralgule2003@gmail.com"
            className="text-blue-400 hover:underline flex items-center justify-center gap-1 mt-2"
          >
            <MdEmail size={16} />
            dnyaneshwaralgule2003@gmail.com
          </a>
        </p>
      </div>
    </section>
  );
};

export default Contact;
