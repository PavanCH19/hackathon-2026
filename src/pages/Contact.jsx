import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! We will get back to you soon.');
    console.log('Contact Form:', formData);
    setFormData({ name: '', email: '', message: '' });
  };

  const contactInfo = [
    { icon: '📧', label: 'Email', value: 'technovahackfest@gmail.com', link: 'mailto:technovahackfest@gmail.com' },
    { icon: '📞', label: 'Phone', value: '+91 XXXXXXXXXX', link: 'tel:+91XXXXXXXXXX' },
    { icon: '🏫', label: 'Venue', value: 'Your College Name, City, State - PIN', link: null },
  ];

  const socialMedia = [
    { name: 'GitHub', icon: '💻', link: 'https://github.com', color: 'cyan' },
    { name: 'LinkedIn', icon: '💼', link: 'https://linkedin.com', color: 'purple' },
    { name: 'Twitter', icon: '🐦', link: 'https://twitter.com', color: 'cyan' },
    { name: 'Instagram', icon: '📸', link: 'https://instagram.com', color: 'purple' },
  ];

  const faqs = [
    { q: 'Can I participate in multiple events?', a: 'Yes! You can register for all three competitions.' },
    { q: 'Is there a registration fee?', a: 'The event is free for all students.' },
    { q: 'Do I need a team for CodeSprint?', a: 'No, CodeSprint and BugBusters are individual events.' },
    { q: 'Can I form teams on-spot?', a: 'Yes, you can form teams during the event.' },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in">
            <div className="text-7xl mb-6 float">📞</div>
            <h1 className="text-5xl md:text-7xl font-black orbitron mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Have questions? We're here to help. Reach out to us anytime!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400">
                Contact Information
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mb-8"></div>

              <div className="space-y-6 mb-12">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="bg-slate-800/50 border-2 border-cyan-400/30 p-6 flex items-start space-x-4 card-hover"
                  >
                    <div className="text-4xl flex-shrink-0">{info.icon}</div>
                    <div>
                      <h3 className="text-xl font-bold text-cyan-400 mb-2">{info.label}</h3>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-gray-300 hover:text-cyan-400 transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-300">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Media */}
              <h3 className="text-2xl font-bold orbitron mb-6 text-purple-400">
                Follow Us
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {socialMedia.map((social, index) => (
                  <a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`bg-slate-800/50 border-2 ${
                      social.color === 'cyan' ? 'border-cyan-400/30' : 'border-purple-400/30'
                    } p-6 flex items-center space-x-4 card-hover group`}
                  >
                    <div className="text-3xl group-hover:scale-110 transition-transform">
                      {social.icon}
                    </div>
                    <span className={`font-semibold ${
                      social.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'
                    }`}>
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400">
                Send Us a Message
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mb-8"></div>

              <div className="bg-slate-800/50 border-2 border-purple-400/30 p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-purple-400 font-semibold mb-2 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-900 border-2 border-purple-400/30 text-white focus:border-purple-400 focus:outline-none transition-all"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label className="block text-purple-400 font-semibold mb-2 uppercase tracking-wider">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-slate-900 border-2 border-purple-400/30 text-white focus:border-purple-400 focus:outline-none transition-all"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-purple-400 font-semibold mb-2 uppercase tracking-wider">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="6"
                      className="w-full px-4 py-3 bg-slate-900 border-2 border-purple-400/30 text-white focus:border-purple-400 focus:outline-none transition-all"
                      placeholder="Type your message here..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold uppercase text-lg rounded neon-border btn-hover transform hover:scale-105 transition-transform"
                  >
                    Send Message →
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-slate-950 grid-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400 text-center">
            Frequently Asked Questions
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border-2 border-cyan-400/30 p-6 card-hover"
              >
                <h3 className="text-xl font-bold text-cyan-400 mb-3">{faq.q}</h3>
                <p className="text-gray-300">{faq.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-xl text-gray-300 mb-4">
              Have more questions?
            </p>
            <a
              href="mailto:technovahackfest@gmail.com"
              className="inline-block px-8 py-3 border-2 border-cyan-400 text-cyan-400 font-bold uppercase rounded hover:bg-cyan-400/10 transition-all"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400 text-center">
            Event Location
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto mb-12"></div>

          <div className="bg-slate-800/50 border-2 border-purple-400/30 p-8 text-center">
            <div className="text-6xl mb-6">📍</div>
            <h3 className="text-2xl font-bold text-purple-400 mb-4">
              Your College Name
            </h3>
            <p className="text-xl text-gray-300 mb-6">
              City, State - PIN Code
            </p>
            <p className="text-gray-400 mb-8">
              Detailed directions and campus map will be sent to all registered participants
            </p>
            <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold uppercase rounded neon-border btn-hover">
              Get Directions
            </button>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-20 bg-slate-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400 text-center">
            Quick Links
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-12"></div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'About', link: '/about' },
              { name: 'Competitions', link: '/competitions' },
              { name: 'Schedule', link: '/schedule' },
              { name: 'Register', link: '/register' },
            ].map((item, index) => (
              <a
                key={index}
                href={item.link}
                className="py-4 px-6 bg-slate-800/50 border border-cyan-400/30 text-cyan-400 text-center font-semibold hover:bg-cyan-400/10 hover:border-cyan-400 transition-all"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Office Hours */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400">
            We're Here to Help
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Our team is available Monday to Friday, 9:00 AM - 6:00 PM
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a
              href="mailto:technovahackfest@gmail.com"
              className="px-12 py-5 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold uppercase text-xl rounded neon-border btn-hover transform hover:scale-105 transition-transform"
            >
              Email Us
            </a>
            <a
              href="tel:+91XXXXXXXXXX"
              className="px-12 py-5 border-2 border-cyan-400 text-cyan-400 font-bold uppercase text-xl rounded hover:bg-cyan-400/10 transition-all"
            >
              Call Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
