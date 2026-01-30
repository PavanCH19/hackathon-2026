import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Set event date (example: March 15, 2026)
    const eventDate = new Date('2026-03-15T09:00:00').getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = eventDate - now;

      setCountdown({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const highlights = [
    { icon: '🏆', title: '3 Competitive Events', desc: 'Multiple challenges to showcase your skills' },
    { icon: '👥', title: 'Individual & Team', desc: 'Solo battles and team collaborations' },
    { icon: '⚖️', title: 'Industry Standards', desc: 'Professional judging criteria' },
    { icon: '🎓', title: 'Certificates for All', desc: 'Recognition for every participant' },
    { icon: '💰', title: 'Exciting Prizes', desc: 'Win cash rewards and goodies' },
    { icon: '🚀', title: 'Innovation Focus', desc: 'Build real-world solutions' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-background">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
            <div className="w-full h-full border border-cyan-500/20 transform rotate-45"></div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          {/* Logo/Badge */}
          <div className="flex justify-center mb-8 fade-in">
            <div className="relative">
              <div className="w-24 h-24 border-4 border-cyan-400 flex items-center justify-center transform rotate-45 hover:rotate-180 transition-transform duration-700">
                <span className="text-4xl transform -rotate-45 orbitron font-bold text-cyan-400">TN</span>
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-cyan-400 animate-ping"></div>
            </div>
          </div>

          {/* Main Title */}
          <h1
            className="text-6xl md:text-8xl font-black orbitron mb-4 fade-in glitch"
            data-text="TECHNOVA HACKFEST"
          >
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
              TECHNOVA HACKFEST
            </span>
            <br />
            <span className="text-5xl md:text-7xl neon-text">2026</span>
          </h1>

          {/* Subtitle */}
          <div className="flex items-center justify-center space-x-4 mb-12 fade-in">
            <span className="w-16 h-0.5 bg-gradient-to-r from-transparent to-cyan-400"></span>
            <p className="text-2xl md:text-3xl font-bold text-gray-300 tracking-widest">
              CODE <span className="text-cyan-400">•</span> DEBUG <span className="text-purple-500">•</span> BUILD
            </p>
            <span className="w-16 h-0.5 bg-gradient-to-l from-transparent to-purple-500"></span>
          </div>

          {/* Event Details */}
          <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-12 mb-12 fade-in">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-cyan-500/20 border border-cyan-400 flex items-center justify-center">
                <span className="text-2xl">📅</span>
              </div>
              <div className="text-left">
                <p className="text-sm text-gray-400 uppercase tracking-wider">Date</p>
                <p className="text-lg font-bold text-white">15 / 03 / 2026</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-500/20 border border-purple-400 flex items-center justify-center">
                <span className="text-2xl">📍</span>
              </div>
              <div className="text-left">
                <p className="text-sm text-gray-400 uppercase tracking-wider">Venue</p>
                <p className="text-lg font-bold text-white">Your College Name</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-cyan-500/20 border border-cyan-400 flex items-center justify-center">
                <span className="text-2xl">⏰</span>
              </div>
              <div className="text-left">
                <p className="text-sm text-gray-400 uppercase tracking-wider">Time</p>
                <p className="text-lg font-bold text-white">9:00 AM – 6:00 PM</p>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16 fade-in">
            <Link
              to="/register"
              className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold uppercase text-lg rounded neon-border btn-hover transform hover:scale-105 transition-transform"
            >
              Register Now →
            </Link>
            <Link
              to="/competitions"
              className="px-10 py-4 border-2 border-cyan-400 text-cyan-400 font-bold uppercase text-lg rounded hover:bg-cyan-400/10 transition-all"
            >
              View Competitions
            </Link>
          </div>

          {/* Scroll Indicator */}
          <div className="fade-in float">
            <p className="text-gray-500 text-sm mb-2">Scroll to explore</p>
            <div className="w-6 h-10 border-2 border-cyan-400/50 rounded-full mx-auto flex justify-center">
              <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900 noise">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold orbitron text-center mb-4 text-cyan-400">
            Event Starts In
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-16"></div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { value: countdown.days, label: 'Days' },
              { value: countdown.hours, label: 'Hours' },
              { value: countdown.minutes, label: 'Minutes' },
              { value: countdown.seconds, label: 'Seconds' },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border-2 border-cyan-400/30 p-8 text-center transform hover:scale-105 transition-all duration-300 card-hover scanline"
              >
                <div className="text-5xl md:text-6xl font-bold orbitron text-cyan-400 mb-2">
                  {String(item.value).padStart(2, '0')}
                </div>
                <div className="text-gray-400 uppercase tracking-widest text-sm">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Overview */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold orbitron mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                About the Event
              </span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              TECHNOVA HACKFEST 2026 is a college-level technical fest designed to test{' '}
              <span className="text-cyan-400 font-semibold">problem-solving</span>,{' '}
              <span className="text-purple-400 font-semibold">debugging skills</span>, and{' '}
              <span className="text-cyan-400 font-semibold">innovation</span> through three exciting competitions.
            </p>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 bg-slate-950 grid-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold orbitron text-center mb-4 text-cyan-400">
            Event Highlights
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-16"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-slate-900/50 border border-cyan-400/30 p-8 hover:border-cyan-400 transition-all duration-300 card-hover group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold orbitron mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Ready to Compete?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join hundreds of students in this ultimate test of technical prowess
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

export default Home;
