import React from 'react';
import { Link } from 'react-router-dom';

const Competitions = () => {
  const competitions = [
    {
      title: 'CodeSprint',
      subtitle: 'DSA Challenge',
      type: 'Individual',
      focus: 'Algorithms & Logic',
      duration: '60–90 minutes',
      icon: '⚡',
      color: 'cyan',
      link: '/competitions/codesprint',
      description: 'Test your algorithmic prowess with challenging DSA problems',
      features: ['3-5 Problems', 'Easy to Hard', 'Time Optimized', 'Multiple Languages'],
    },
    {
      title: 'BugBusters',
      subtitle: 'Debugging Contest',
      type: 'Individual',
      focus: 'Error Detection & Fixing',
      duration: '45–60 minutes',
      icon: '🐞',
      color: 'purple',
      link: '/competitions/bugbusters',
      description: 'Hunt down bugs and fix them before time runs out',
      features: ['5-7 Programs', 'Syntax Errors', 'Logic Bugs', 'Runtime Issues'],
    },
    {
      title: 'InnovateX',
      subtitle: 'Hackathon',
      type: 'Team (2–4)',
      focus: 'Innovation & Development',
      duration: '12 / 24 hours',
      icon: '💡',
      color: 'cyan',
      link: '/competitions/innovatex',
      description: 'Build innovative solutions to real-world problems',
      features: ['Team Challenge', 'Problem Selection', 'Mentorship', 'Live Demo'],
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in">
            <h1 className="text-5xl md:text-7xl font-black orbitron mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Competitions
              </span>
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Three thrilling competitions designed to test your coding, debugging, and innovation skills
            </p>
          </div>
        </div>
      </section>

      {/* Competitions Grid */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {competitions.map((comp, index) => (
              <div
                key={index}
                className={`bg-slate-800/50 border-2 ${
                  comp.color === 'cyan' ? 'border-cyan-400/30' : 'border-purple-400/30'
                } p-8 card-hover group relative overflow-hidden`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Background Icon */}
                <div className="absolute -right-10 -bottom-10 text-9xl opacity-5 group-hover:opacity-10 transition-opacity">
                  {comp.icon}
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                    {comp.icon}
                  </div>
                  
                  <h2 className={`text-3xl font-bold orbitron mb-2 ${
                    comp.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'
                  }`}>
                    {comp.title}
                  </h2>
                  
                  <p className="text-xl text-gray-400 mb-6">{comp.subtitle}</p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-3">
                      <span className={`${
                        comp.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'
                      }`}>
                        👤
                      </span>
                      <span className="text-gray-300">
                        <span className="font-semibold">Type:</span> {comp.type}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <span className={`${
                        comp.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'
                      }`}>
                        🎯
                      </span>
                      <span className="text-gray-300">
                        <span className="font-semibold">Focus:</span> {comp.focus}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <span className={`${
                        comp.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'
                      }`}>
                        ⏱️
                      </span>
                      <span className="text-gray-300">
                        <span className="font-semibold">Duration:</span> {comp.duration}
                      </span>
                    </div>
                  </div>

                  <p className="text-gray-400 mb-6">{comp.description}</p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {comp.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className={`text-sm py-2 px-3 border ${
                          comp.color === 'cyan' 
                            ? 'border-cyan-400/30 text-cyan-400' 
                            : 'border-purple-400/30 text-purple-400'
                        } text-center`}
                      >
                        {feature}
                      </div>
                    ))}
                  </div>

                  {/* Button */}
                  <Link
                    to={comp.link}
                    className={`block w-full py-3 text-center font-bold uppercase border-2 ${
                      comp.color === 'cyan'
                        ? 'border-cyan-400 text-cyan-400 hover:bg-cyan-400/10'
                        : 'border-purple-400 text-purple-400 hover:bg-purple-400/10'
                    } transition-all duration-300`}
                  >
                    View Full Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competition Flow */}
      <section className="py-20 bg-slate-950 grid-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold orbitron mb-6 text-cyan-400">
              Event Flow
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-8"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center slide-in-left">
              <div className="w-20 h-20 mx-auto mb-6 bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center text-3xl font-bold orbitron text-cyan-400">
                1
              </div>
              <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-3">Morning Session</h3>
              <p className="text-gray-400">CodeSprint & BugBusters run sequentially with short breaks</p>
            </div>

            <div className="text-center slide-in-left" style={{ animationDelay: '0.1s' }}>
              <div className="w-20 h-20 mx-auto mb-6 bg-purple-500/20 border-2 border-purple-400 flex items-center justify-center text-3xl font-bold orbitron text-purple-400">
                2
              </div>
              <h3 className="text-2xl font-bold orbitron text-purple-400 mb-3">Afternoon</h3>
              <p className="text-gray-400">Lunch break followed by InnovateX hackathon development phase</p>
            </div>

            <div className="text-center slide-in-left" style={{ animationDelay: '0.2s' }}>
              <div className="w-20 h-20 mx-auto mb-6 bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center text-3xl font-bold orbitron text-cyan-400">
                3
              </div>
              <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-3">Evening</h3>
              <p className="text-gray-400">Final presentations, judging, and results announcement</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold orbitron mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Choose Your Battle
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Register now and compete in one or all three competitions
          </p>
          <Link
            to="/register"
            className="inline-block px-12 py-5 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold uppercase text-xl rounded neon-border btn-hover transform hover:scale-105 transition-transform"
          >
            Register Now →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Competitions;
