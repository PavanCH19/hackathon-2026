import React from 'react';

const About = () => {
  const objectives = [
    { title: 'Improve DSA & Debugging Skills', icon: '🧠', desc: 'Enhance your algorithmic thinking and error-detection abilities' },
    { title: 'Promote Teamwork', icon: '🤝', desc: 'Foster collaboration and creative problem-solving in teams' },
    { title: 'Practical Problem Solving', icon: '💡', desc: 'Apply theoretical knowledge to real-world challenges' },
    { title: 'Bridge Academia & Industry', icon: '🌉', desc: 'Connect classroom learning with industry standards' },
  ];

  const participants = [
    { title: 'Undergraduate Students', icon: '🎓', desc: 'All UG students are welcome' },
    { title: 'Postgraduate Students', icon: '📚', desc: 'PG students can participate' },
    { title: 'All Branches', icon: '🔧', desc: 'CSE, IT, ECE, and more' },
    { title: 'All Skill Levels', icon: '📊', desc: 'From beginners to experts' },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 fade-in">
            <h1 className="text-5xl md:text-7xl font-black orbitron mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                About the Event
              </span>
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-8"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-slate-800/50 border-2 border-cyan-400/30 p-10 backdrop-blur-sm slide-in-left">
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                <span className="text-cyan-400 font-bold text-2xl">TECHNOVA HACKFEST 2026</span> is an initiative 
                to encourage students to think logically, code efficiently, debug smartly, and build innovative 
                solutions for real-world problems.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed">
                This college-level technical fest brings together the brightest minds to compete, collaborate, 
                and create. Whether you're a seasoned coder or just starting your journey, TECHNOVA offers 
                a platform to showcase your skills and learn from the best.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 bg-slate-900 noise">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold orbitron mb-6 text-cyan-400">
              Our Vision
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-8"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-slate-800/50 border border-cyan-400/30 p-8 text-center card-hover group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🎯</div>
              <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-4">Showcase Talent</h3>
              <p className="text-gray-400">
                Create a platform where students can demonstrate their technical prowess and innovative thinking
              </p>
            </div>

            <div className="bg-slate-800/50 border border-purple-400/30 p-8 text-center card-hover group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">📖</div>
              <h3 className="text-2xl font-bold orbitron text-purple-400 mb-4">Learn by Competing</h3>
              <p className="text-gray-400">
                Foster growth through healthy competition and exposure to challenging problems
              </p>
            </div>

            <div className="bg-slate-800/50 border border-cyan-400/30 p-8 text-center card-hover group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🚀</div>
              <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-4">Innovate Together</h3>
              <p className="text-gray-400">
                Encourage collaboration and creative problem-solving to build impactful solutions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives Section */}
      <section className="py-20 bg-slate-950 grid-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold orbitron mb-6 text-cyan-400">
              Our Objectives
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-8"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {objectives.map((item, index) => (
              <div
                key={index}
                className="bg-slate-900/50 border-2 border-cyan-400/30 p-8 flex items-start space-x-6 card-hover group"
              >
                <div className="text-5xl flex-shrink-0 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-lg">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Can Participate */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold orbitron mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Who Can Participate?
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-8"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {participants.map((item, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-cyan-400/30 p-8 text-center card-hover group"
              >
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold orbitron text-cyan-400 mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-cyan-500/10 border-2 border-cyan-400/50 p-8 max-w-3xl mx-auto">
              <p className="text-2xl font-bold orbitron text-cyan-400 mb-4">
                Everyone is Welcome! 🎉
              </p>
              <p className="text-lg text-gray-300">
                Whether you're a coding wizard or just starting your tech journey, TECHNOVA HACKFEST 
                is designed to challenge and inspire participants of all skill levels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-900 border-t border-cyan-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="slide-in-left">
              <div className="text-5xl md:text-6xl font-bold orbitron text-cyan-400 mb-2">3</div>
              <div className="text-gray-400 uppercase tracking-wider">Competitions</div>
            </div>
            <div className="slide-in-left" style={{ animationDelay: '0.1s' }}>
              <div className="text-5xl md:text-6xl font-bold orbitron text-purple-400 mb-2">500+</div>
              <div className="text-gray-400 uppercase tracking-wider">Participants</div>
            </div>
            <div className="slide-in-right" style={{ animationDelay: '0.2s' }}>
              <div className="text-5xl md:text-6xl font-bold orbitron text-cyan-400 mb-2">12</div>
              <div className="text-gray-400 uppercase tracking-wider">Hours</div>
            </div>
            <div className="slide-in-right" style={{ animationDelay: '0.3s' }}>
              <div className="text-5xl md:text-6xl font-bold orbitron text-purple-400 mb-2">100%</div>
              <div className="text-gray-400 uppercase tracking-wider">Innovation</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
