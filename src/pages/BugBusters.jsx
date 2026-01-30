import React from 'react';
import { Link } from 'react-router-dom';

const BugBusters = () => {
  const rules = [
    'Individual event - solo participation only',
    'Fixed language per round (announced at start)',
    'Only debugging allowed - no complete rewrites',
    'No internet access or AI tools permitted',
    'Time-bound challenge with strict deadlines',
  ];

  const format = [
    { title: '5-7 Buggy Programs', desc: 'Programs with different types of errors' },
    { title: 'Mixed Error Types', desc: 'Syntax, logical, and runtime errors' },
    { title: '60 Minutes', desc: 'Time limit to identify and fix all bugs' },
    { title: 'Progressive Difficulty', desc: 'Easy bugs first, complex ones later' },
  ];

  const errorTypes = [
    { 
      type: 'Syntax Errors', 
      icon: '📝',
      examples: ['Missing semicolons', 'Incorrect brackets', 'Typos in keywords', 'Invalid syntax'],
      color: 'cyan'
    },
    { 
      type: 'Logical Errors', 
      icon: '🧩',
      examples: ['Wrong conditions', 'Incorrect loops', 'Algorithm flaws', 'Off-by-one errors'],
      color: 'purple'
    },
    { 
      type: 'Runtime Errors', 
      icon: '💥',
      examples: ['Division by zero', 'Array out of bounds', 'Null pointer', 'Memory leaks'],
      color: 'cyan'
    },
  ];

  const evaluation = [
    { criteria: 'Bugs Fixed Correctly', weight: '70%', desc: 'Number and accuracy of fixes' },
    { criteria: 'Time Taken', weight: '20%', desc: 'Speed of identifying and fixing bugs' },
    { criteria: 'Code Clarity', weight: '10%', desc: 'Clean and readable fixes' },
  ];

  const conduct = [
    'No external help or collaboration',
    'Do not modify problem logic unnecessarily',
    'Fair play is mandatory',
    'Report technical issues to coordinators',
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 fade-in">
            <div className="text-7xl mb-6 float">🐞</div>
            <h1 className="text-5xl md:text-7xl font-black orbitron mb-4">
              <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                BugBusters
              </span>
            </h1>
            <p className="text-2xl text-gray-300 mb-8">Debugging Contest</p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-lg">
              <span className="px-4 py-2 bg-purple-500/20 border border-purple-400 text-purple-400">
                👤 Individual
              </span>
              <span className="px-4 py-2 bg-purple-500/20 border border-purple-400 text-purple-400">
                🎯 Error Detection & Fixing
              </span>
              <span className="px-4 py-2 bg-purple-500/20 border border-purple-400 text-purple-400">
                ⏱️ 60 Minutes
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400">Overview</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mb-8"></div>
          <div className="bg-slate-800/50 border-2 border-purple-400/30 p-8">
            <p className="text-xl text-gray-300 leading-relaxed">
              <span className="text-purple-400 font-bold">BugBusters</span> challenges participants to 
              identify and fix bugs in given programs. This competition tests your attention to detail, 
              debugging skills, and ability to understand code quickly. You'll encounter various types of 
              errors - from simple syntax mistakes to complex logical flaws.
            </p>
          </div>
        </div>
      </section>

      {/* Rules */}
      <section className="py-20 bg-slate-950 grid-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400">Rules</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rules.map((rule, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-purple-400/30 p-6 flex items-start space-x-4 card-hover"
              >
                <div className="text-2xl text-purple-400 flex-shrink-0">✓</div>
                <p className="text-gray-300 text-lg">{rule}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competition Format */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400">Competition Format</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {format.map((item, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border-2 border-purple-400/30 p-8 card-hover group"
              >
                <h3 className="text-2xl font-bold orbitron text-purple-400 mb-3">{item.title}</h3>
                <p className="text-gray-300 text-lg">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Error Types */}
      <section className="py-20 bg-slate-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400">Types of Errors</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {errorTypes.map((error, index) => (
              <div
                key={index}
                className={`bg-slate-800/50 border-2 ${
                  error.color === 'cyan' ? 'border-cyan-400/30' : 'border-purple-400/30'
                } p-8 card-hover group`}
              >
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                  {error.icon}
                </div>
                <h3 className={`text-2xl font-bold orbitron mb-4 ${
                  error.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'
                }`}>
                  {error.type}
                </h3>
                <ul className="space-y-2">
                  {error.examples.map((example, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-gray-300">
                      <span className={error.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'}>•</span>
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Evaluation Criteria */}
      <section className="py-20 bg-slate-900 noise">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400">Evaluation Criteria</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mb-8"></div>
          <div className="space-y-6">
            {evaluation.map((item, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border-l-4 border-purple-400 p-8 slide-in-left"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h3 className="text-2xl font-bold orbitron text-purple-400">{item.criteria}</h3>
                  <span className="text-3xl font-bold text-purple-400">{item.weight}</span>
                </div>
                <p className="text-gray-300 text-lg">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-slate-800/50 border-2 border-purple-400/30 p-8">
            <h3 className="text-2xl font-bold orbitron text-purple-400 mb-4">Scoring Details</h3>
            <ul className="space-y-3 text-gray-300 text-lg">
              <li className="flex items-start space-x-3">
                <span className="text-purple-400">•</span>
                <span>Points awarded for each correctly fixed bug</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-purple-400">•</span>
                <span>Bonus points for completing all fixes early</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-purple-400">•</span>
                <span>Partial credit for identifying bugs even if not fully fixed</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-purple-400">•</span>
                <span>Deductions for introducing new bugs</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Code of Conduct */}
      <section className="py-20 bg-slate-950 grid-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400">Code of Conduct</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mb-8"></div>
          <div className="bg-slate-800/50 border-2 border-purple-400/30 p-8">
            <ul className="space-y-4">
              {conduct.map((item, index) => (
                <li key={index} className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-500/20 border border-purple-400 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-purple-400 font-bold">{index + 1}</span>
                  </div>
                  <p className="text-gray-300 text-lg">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400">Pro Tips</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-purple-500/10 border-2 border-purple-400/50 p-6">
              <h3 className="text-xl font-bold text-purple-400 mb-3">💡 Read Carefully</h3>
              <p className="text-gray-300">Understand the expected output before making changes</p>
            </div>
            <div className="bg-purple-500/10 border-2 border-purple-400/50 p-6">
              <h3 className="text-xl font-bold text-purple-400 mb-3">🔍 Test Thoroughly</h3>
              <p className="text-gray-300">Verify your fixes with multiple test cases</p>
            </div>
            <div className="bg-purple-500/10 border-2 border-purple-400/50 p-6">
              <h3 className="text-xl font-bold text-purple-400 mb-3">⚡ Prioritize</h3>
              <p className="text-gray-300">Start with easier bugs to maximize your score</p>
            </div>
            <div className="bg-purple-500/10 border-2 border-purple-400/50 p-6">
              <h3 className="text-xl font-bold text-purple-400 mb-3">📝 Document</h3>
              <p className="text-gray-300">Keep track of changes you make</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold orbitron mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Ready to Hunt Bugs?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Show off your debugging superpowers
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/register"
              className="px-12 py-5 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold uppercase text-xl rounded neon-border btn-hover transform hover:scale-105 transition-transform"
            >
              Register Now →
            </Link>
            <Link
              to="/competitions"
              className="px-12 py-5 border-2 border-purple-400 text-purple-400 font-bold uppercase text-xl rounded hover:bg-purple-400/10 transition-all"
            >
              ← Back to Competitions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BugBusters;
