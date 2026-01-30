import React from 'react';
import { Link } from 'react-router-dom';

const CodeSprint = () => {
  const rules = [
    'Individual participation only',
    'Languages allowed: C, C++, Java, Python',
    'No internet access during competition',
    'No AI tools or external help',
    'Plagiarism will lead to immediate disqualification',
  ];

  const format = [
    { title: '3-5 DSA Problems', desc: 'Ranging from easy to hard difficulty' },
    { title: 'Mixed Difficulty', desc: 'Easy → Medium → Hard progression' },
    { title: '90 Minutes', desc: 'Time limit to solve all problems' },
    { title: 'Standard I/O', desc: 'Use stdin/stdout for input/output' },
  ];

  const evaluation = [
    { criteria: 'Correctness', weight: '60%', desc: 'Solution produces correct output for all test cases' },
    { criteria: 'Time Complexity', weight: '25%', desc: 'Efficient algorithmic approach' },
    { criteria: 'Space Optimization', weight: '15%', desc: 'Memory-efficient implementation' },
  ];

  const conduct = [
    'No discussion with other participants during the contest',
    'Follow all instructions from coordinators',
    'Maintain discipline and fair play',
    'Report any technical issues immediately',
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 fade-in">
            <div className="text-7xl mb-6 float">⚡</div>
            <h1 className="text-5xl md:text-7xl font-black orbitron mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                CodeSprint
              </span>
            </h1>
            <p className="text-2xl text-gray-300 mb-8">DSA Challenge</p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-lg">
              <span className="px-4 py-2 bg-cyan-500/20 border border-cyan-400 text-cyan-400">
                👤 Individual
              </span>
              <span className="px-4 py-2 bg-cyan-500/20 border border-cyan-400 text-cyan-400">
                🎯 Algorithms & Logic
              </span>
              <span className="px-4 py-2 bg-cyan-500/20 border border-cyan-400 text-cyan-400">
                ⏱️ 90 Minutes
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400">Overview</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mb-8"></div>
          <div className="bg-slate-800/50 border-2 border-cyan-400/30 p-8">
            <p className="text-xl text-gray-300 leading-relaxed">
              <span className="text-cyan-400 font-bold">CodeSprint</span> is an intense algorithmic 
              competition that tests your ability to solve Data Structures & Algorithms problems efficiently. 
              You'll face a series of progressively challenging problems that require logical thinking, 
              optimal solutions, and clean code implementation.
            </p>
          </div>
        </div>
      </section>

      {/* Rules */}
      <section className="py-20 bg-slate-950 grid-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400">Rules</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rules.map((rule, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-cyan-400/30 p-6 flex items-start space-x-4 card-hover"
              >
                <div className="text-2xl text-cyan-400 flex-shrink-0">✓</div>
                <p className="text-gray-300 text-lg">{rule}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competition Format */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400">Competition Format</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {format.map((item, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border-2 border-cyan-400/30 p-8 card-hover group"
              >
                <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-3">{item.title}</h3>
                <p className="text-gray-300 text-lg">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-cyan-500/10 border-2 border-cyan-400/50 p-8">
            <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-4">Problem Types</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {['Arrays', 'Strings', 'Linked Lists', 'Trees', 'Graphs', 'Dynamic Programming', 
                'Sorting', 'Searching', 'Recursion'].map((topic, idx) => (
                <div
                  key={idx}
                  className="py-2 px-4 bg-slate-800/50 border border-cyan-400/30 text-cyan-400 text-center"
                >
                  {topic}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Evaluation Criteria */}
      <section className="py-20 bg-slate-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400">Evaluation Criteria</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mb-8"></div>
          <div className="space-y-6">
            {evaluation.map((item, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border-l-4 border-cyan-400 p-8 slide-in-left"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 className="text-2xl font-bold orbitron text-cyan-400">{item.criteria}</h3>
                  <span className="text-3xl font-bold text-cyan-400">{item.weight}</span>
                </div>
                <p className="text-gray-300 text-lg">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-slate-800/50 border-2 border-cyan-400/30 p-8">
            <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-4">Scoring System</h3>
            <ul className="space-y-3 text-gray-300 text-lg">
              <li className="flex items-start space-x-3">
                <span className="text-cyan-400">•</span>
                <span>Each problem has a specific point value based on difficulty</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-cyan-400">•</span>
                <span>Partial marks for partially correct solutions</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-cyan-400">•</span>
                <span>Time bonus for faster submissions</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-cyan-400">•</span>
                <span>Penalty for wrong submissions</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Code of Conduct */}
      <section className="py-20 bg-slate-900 noise">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400">Code of Conduct</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mb-8"></div>
          <div className="bg-slate-800/50 border-2 border-cyan-400/30 p-8">
            <ul className="space-y-4">
              {conduct.map((item, index) => (
                <li key={index} className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-cyan-500/20 border border-cyan-400 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-cyan-400 font-bold">{index + 1}</span>
                  </div>
                  <p className="text-gray-300 text-lg">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold orbitron mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Ready to Sprint?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Register now and prove your algorithmic prowess
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/register"
              className="px-12 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold uppercase text-xl rounded neon-border btn-hover transform hover:scale-105 transition-transform"
            >
              Register Now →
            </Link>
            <Link
              to="/competitions"
              className="px-12 py-5 border-2 border-cyan-400 text-cyan-400 font-bold uppercase text-xl rounded hover:bg-cyan-400/10 transition-all"
            >
              ← Back to Competitions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CodeSprint;
