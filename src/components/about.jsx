import { useState } from "react";
import {
  X,
  Send,
  User,
  Mail,
  Briefcase,
  DollarSign,
  Calendar,
  MessageSquare,
  CheckCircle,
} from "lucide-react";
import Img2 from "../images/working.webp";

export default function About() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    timeline: "",
    message: "",
  });

  const skills = [
    { name: "WORDPRESS", percentage: 90 },
    { name: "HTML", percentage: 95 },
    { name: "PHP", percentage: 85 },
    { name: "CSS", percentage: 95 },
  ];

  const projectTypes = [
    "Website Development",
    "E-commerce Store",
    "WordPress Site",
    "Landing Page",
    "Portfolio Site",
    "Custom Web App",
    "Other",
  ];

  const budgetRanges = [
    "$500 - $1,000",
    "$1,000 - $3,000",
    "$3,000 - $5,000",
    "$5,000 - $10,000",
    "$10,000+",
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // EmailJS configuration - you'll need to set this up
    // For now, I'll show you how to structure it
    try {
      // Method 1: Using EmailJS (recommended)
      // You need to sign up at emailjs.com and get your credentials
      const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            service_id: "YOUR_SERVICE_ID", // Replace with your EmailJS service ID
            template_id: "YOUR_TEMPLATE_ID", // Replace with your EmailJS template ID
            user_id: "YOUR_PUBLIC_KEY", // Replace with your EmailJS public key
            template_params: {
              to_email: "lakinduravishka99@gmail.com", // Your email address
              from_name: formData.name,
              from_email: formData.email,
              company: formData.company,
              project_type: formData.projectType,
              budget: formData.budget,
              timeline: formData.timeline,
              message: formData.message,
            },
          }),
        }
      );

      if (response.ok) {
        setIsSuccess(true);
        setTimeout(() => {
          setIsModalOpen(false);
          setIsSuccess(false);
          setFormData({
            name: "",
            email: "",
            company: "",
            projectType: "",
            budget: "",
            timeline: "",
            message: "",
          });
        }, 2000);
      }
    } catch (error) {
      console.error("Error sending email:", error);
      alert("Failed to send message. Please try again or contact me directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-black text-white py-20 px-6 lg:px-12" id="about">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <div className="relative">
            <img
              src={Img2}
              alt="Developer at work"
              className="rounded-lg w-full h-auto object-cover"
            />

            {/* Experience Badge */}
            <div className="absolute bottom-0 left-0 bg-gray-900/90 backdrop-blur-sm px-8 py-6 rounded-tr-lg">
              <div className="text-6xl font-bold text-white mb-2">03</div>
              <div className="text-sm text-gray-300">Years of Experience</div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6">
            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Read About My Life Struggle Story!
            </h2>

            {/* Description */}
            <p className="text-gray-300 text-lg leading-relaxed">
              Discover the journey of my life, overcoming challenges and
              obstacles with determination. Read how I turned struggles into
              success, shaping the person I am today.
            </p>

            {/* Skills Progress Bars */}
            <div className="space-y-6 pt-4">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-semibold text-white">
                      {skill.name}
                    </span>
                    <span className="font-semibold text-white">
                      {skill.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-orange-600 h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-6">
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Hire Me!
              </button>
              <a
                href="https://www.linkedin.com/in/lakindu-ravishka-128459275/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="border-2 border-white hover:bg-white hover:text-black text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300">
                  About Me
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-gray-900 rounded-2xl max-w-2xl w-full my-8 relative border border-gray-800 shadow-2xl">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Header */}
            <div className="p-8 border-b border-gray-800">
              <h3 className="text-3xl font-bold text-white mb-2">
                Let's Start Your Project
              </h3>
              <p className="text-gray-400">
                Fill out the form below and I'll get back to you within 24 hours
              </p>
            </div>

            {/* Success Message */}
            {isSuccess ? (
              <div className="p-8 flex flex-col items-center justify-center py-20">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-10 h-10 text-green-500" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-2">
                  Message Sent!
                </h4>
                <p className="text-gray-400 text-center">
                  Thank you for reaching out. I'll get back to you soon!
                </p>
              </div>
            ) : (
              /* Form */
              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                {/* Name & Email */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <User className="w-4 h-4 inline mr-2" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-600 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <Mail className="w-4 h-4 inline mr-2" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-600 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <Briefcase className="w-4 h-4 inline mr-2" />
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-600 transition-colors"
                    placeholder="Your Company Name"
                  />
                </div>

                {/* Project Type & Budget */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Project Type *
                    </label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-600 transition-colors"
                    >
                      <option value="">Select type</option>
                      {projectTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      <DollarSign className="w-4 h-4 inline mr-2" />
                      Budget Range
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-600 transition-colors"
                    >
                      <option value="">Select range</option>
                      {budgetRanges.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <Calendar className="w-4 h-4 inline mr-2" />
                    Project Timeline
                  </label>
                  <input
                    type="text"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleInputChange}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-600 transition-colors"
                    placeholder="e.g., 2-3 weeks, 1 month"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    <MessageSquare className="w-4 h-4 inline mr-2" />
                    Project Description *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="4"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-600 transition-colors resize-none"
                    placeholder="Tell me about your project requirements..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
