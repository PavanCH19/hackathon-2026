import React, { useState } from 'react';

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    college: '',
    event: '',
    teamName: '',
    teamMembers: '',
  });

  const [showTeamFields, setShowTeamFields] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === 'event') {
      setShowTeamFields(value === 'innovatex');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Registration submitted! You will receive a confirmation email shortly.');
    console.log('Form Data:', formData);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in">
            <h1 className="text-5xl md:text-7xl font-black orbitron mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Register Now
              </span>
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Secure your spot in TECHNOVA HACKFEST 2026
            </p>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-800/50 border-2 border-cyan-400/30 p-8 md:p-12 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label className="block text-cyan-400 font-semibold mb-2 uppercase tracking-wider">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900 border-2 border-cyan-400/30 text-white focus:border-cyan-400 focus:outline-none transition-all"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-cyan-400 font-semibold mb-2 uppercase tracking-wider">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900 border-2 border-cyan-400/30 text-white focus:border-cyan-400 focus:outline-none transition-all"
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-cyan-400 font-semibold mb-2 uppercase tracking-wider">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900 border-2 border-cyan-400/30 text-white focus:border-cyan-400 focus:outline-none transition-all"
                  placeholder="+91 XXXXXXXXXX"
                />
              </div>

              {/* College */}
              <div>
                <label className="block text-cyan-400 font-semibold mb-2 uppercase tracking-wider">
                  College Name *
                </label>
                <input
                  type="text"
                  name="college"
                  value={formData.college}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900 border-2 border-cyan-400/30 text-white focus:border-cyan-400 focus:outline-none transition-all"
                  placeholder="Your College/University Name"
                />
              </div>

              {/* Event Selection */}
              <div>
                <label className="block text-cyan-400 font-semibold mb-2 uppercase tracking-wider">
                  Select Event *
                </label>
                <select
                  name="event"
                  value={formData.event}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-900 border-2 border-cyan-400/30 text-white focus:border-cyan-400 focus:outline-none transition-all"
                >
                  <option value="">Choose an event</option>
                  <option value="codesprint">CodeSprint - DSA Challenge</option>
                  <option value="bugbusters">BugBusters - Debugging Contest</option>
                  <option value="innovatex">InnovateX - Hackathon (Team Event)</option>
                  <option value="all">All Events</option>
                </select>
              </div>

              {/* Team Fields (shown only for InnovateX) */}
              {showTeamFields && (
                <>
                  <div className="pt-6 border-t border-cyan-400/30">
                    <h3 className="text-2xl font-bold orbitron text-purple-400 mb-6">
                      Team Information
                    </h3>
                  </div>

                  <div>
                    <label className="block text-purple-400 font-semibold mb-2 uppercase tracking-wider">
                      Team Name *
                    </label>
                    <input
                      type="text"
                      name="teamName"
                      value={formData.teamName}
                      onChange={handleChange}
                      required={showTeamFields}
                      className="w-full px-4 py-3 bg-slate-900 border-2 border-purple-400/30 text-white focus:border-purple-400 focus:outline-none transition-all"
                      placeholder="Choose a creative team name"
                    />
                  </div>

                  <div>
                    <label className="block text-purple-400 font-semibold mb-2 uppercase tracking-wider">
                      Team Members (Names & Emails) *
                    </label>
                    <textarea
                      name="teamMembers"
                      value={formData.teamMembers}
                      onChange={handleChange}
                      required={showTeamFields}
                      rows="4"
                      className="w-full px-4 py-3 bg-slate-900 border-2 border-purple-400/30 text-white focus:border-purple-400 focus:outline-none transition-all"
                      placeholder="Member 1: Name, Email&#10;Member 2: Name, Email&#10;Member 3: Name, Email"
                    />
                    <p className="text-gray-400 text-sm mt-2">
                      Enter details of all team members (2-4 members including yourself)
                    </p>
                  </div>
                </>
              )}

              {/* Submit Button */}
              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold uppercase text-lg rounded neon-border btn-hover transform hover:scale-105 transition-transform"
                >
                  Complete Registration →
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Registration Instructions */}
      <section className="py-20 bg-slate-950 grid-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400 text-center">
            Registration Guidelines
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-800/50 border-2 border-cyan-400/30 p-8 card-hover">
              <div className="text-5xl mb-4">📝</div>
              <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-4">
                Before Deadline
              </h3>
              <p className="text-gray-300 mb-4">
                Register before the deadline to secure your spot. Late registrations may not be accepted.
              </p>
              <div className="text-cyan-400 font-bold">Deadline: March 10, 2026</div>
            </div>

            <div className="bg-slate-800/50 border-2 border-purple-400/30 p-8 card-hover">
              <div className="text-5xl mb-4">👤</div>
              <h3 className="text-2xl font-bold orbitron text-purple-400 mb-4">
                One Registration Per Person
              </h3>
              <p className="text-gray-300 mb-4">
                Each participant should register only once. Multiple registrations from the same person will be rejected.
              </p>
            </div>

            <div className="bg-slate-800/50 border-2 border-cyan-400/30 p-8 card-hover">
              <div className="text-5xl mb-4">👥</div>
              <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-4">
                Team Registration
              </h3>
              <p className="text-gray-300 mb-4">
                For InnovateX hackathon, all team members must register together. Teams can have 2-4 members.
              </p>
            </div>

            <div className="bg-slate-800/50 border-2 border-purple-400/30 p-8 card-hover">
              <div className="text-5xl mb-4">📧</div>
              <h3 className="text-2xl font-bold orbitron text-purple-400 mb-4">
                Confirmation Email
              </h3>
              <p className="text-gray-300 mb-4">
                You will receive a confirmation email with your participant ID and event details within 24 hours.
              </p>
            </div>
          </div>

          <div className="mt-12 bg-cyan-500/10 border-2 border-cyan-400/50 p-8 text-center">
            <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-4">
              Questions About Registration?
            </h3>
            <p className="text-gray-300 mb-6">
              Contact us at <span className="text-cyan-400 font-semibold">technovahackfest@gmail.com</span>
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 border-2 border-cyan-400 text-cyan-400 font-bold uppercase rounded hover:bg-cyan-400/10 transition-all"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Register;
