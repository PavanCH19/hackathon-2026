import React from 'react';
import { Link } from 'react-router-dom';

const InnovateX = () => {
  const teamRules = [
    'Team size: 2-4 members required',
    'One team leader must be designated',
    'Cross-college teams are allowed',
    'All team members must register',
    'Teams can form on-spot or pre-register',
  ];

  const phases = [
    {
      phase: 'Phase 1',
      title: 'Problem Selection',
      icon: '📋',
      desc: 'Choose from provided problem statements or propose your own innovative idea',
      duration: '30 minutes',
      color: 'cyan'
    },
    {
      phase: 'Phase 2',
      title: 'Development',
      icon: '💻',
      desc: 'Design, code, and build your solution. Mentors available for guidance',
      duration: '10-20 hours',
      color: 'purple'
    },
    {
      phase: 'Phase 3',
      title: 'Submission',
      icon: '📤',
      desc: 'Submit GitHub repository/ZIP file along with presentation slides',
      duration: '1 hour',
      color: 'cyan'
    },
    {
      phase: 'Phase 4',
      title: 'Presentation',
      icon: '🎤',
      desc: '5-7 minutes demo followed by 3 minutes Q&A with judges',
      duration: '10 minutes',
      color: 'purple'
    },
  ];

  const judging = [
    { criteria: 'Innovation', weight: '30%', desc: 'Originality and creativity of the solution' },
    { criteria: 'Technical Implementation', weight: '30%', desc: 'Code quality, architecture, and execution' },
    { criteria: 'Feasibility & Impact', weight: '20%', desc: 'Real-world applicability and potential impact' },
    { criteria: 'UI/UX Design', weight: '10%', desc: 'User interface and experience quality' },
    { criteria: 'Presentation', weight: '10%', desc: 'Clarity and effectiveness of demo' },
  ];

  const technologies = [
    'Web Development', 'Mobile Apps', 'AI/ML', 'Blockchain',
    'IoT', 'Cloud Computing', 'Data Science', 'AR/VR',
    'Cybersecurity', 'Game Development', 'DevOps', 'APIs'
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 fade-in">
            <div className="text-7xl mb-6 float">💡</div>
            <h1 className="text-5xl md:text-7xl font-black orbitron mb-4">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                InnovateX
              </span>
            </h1>
            <p className="text-2xl text-gray-300 mb-8">Innovation Hackathon</p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-lg">
              <span className="px-4 py-2 bg-cyan-500/20 border border-cyan-400 text-cyan-400">
                👥 Team (2-4)
              </span>
              <span className="px-4 py-2 bg-purple-500/20 border border-purple-400 text-purple-400">
                🎯 Innovation & Development
              </span>
              <span className="px-4 py-2 bg-cyan-500/20 border border-cyan-400 text-cyan-400">
                ⏱️ 12-24 Hours
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400">Overview</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 mb-8"></div>
          <div className="bg-slate-800/50 border-2 border-cyan-400/30 p-8">
            <p className="text-xl text-gray-300 leading-relaxed">
              <span className="text-cyan-400 font-bold">InnovateX</span> is a team-based hackathon focused 
              on real-world problem solving and innovation. This is your chance to build something impactful, 
              work with talented peers, and create solutions that matter. From ideation to implementation, 
              you'll experience the complete journey of turning ideas into reality.
            </p>
          </div>
        </div>
      </section>

      {/* Team Rules */}
      <section className="py-20 bg-slate-950 grid-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400">Team Rules</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {teamRules.map((rule, index) => (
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

      {/* Hackathon Phases */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400">Hackathon Phases</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 mb-12"></div>
          <div className="space-y-8">
            {phases.map((item, index) => (
              <div
                key={index}
                className={`bg-slate-800/50 border-2 ${
                  item.color === 'cyan' ? 'border-cyan-400/30' : 'border-purple-400/30'
                } p-8 flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-8 card-hover`}
              >
                <div className="flex-shrink-0">
                  <div className={`w-20 h-20 ${
                    item.color === 'cyan' ? 'bg-cyan-500/20 border-cyan-400' : 'bg-purple-500/20 border-purple-400'
                  } border-2 flex items-center justify-center text-5xl`}>
                    {item.icon}
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <h3 className={`text-2xl font-bold orbitron ${
                      item.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'
                    }`}>
                      {item.phase}: {item.title}
                    </h3>
                    <span className={`text-lg font-semibold ${
                      item.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'
                    }`}>
                      {item.duration}
                    </span>
                  </div>
                  <p className="text-gray-300 text-lg">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Judging Criteria */}
      <section className="py-20 bg-slate-950 noise">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400">Judging Criteria</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mb-8"></div>
          <div className="space-y-6">
            {judging.map((item, index) => (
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
        </div>
      </section>

      {/* Technologies */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400">Technology Stack</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mb-8"></div>
          <p className="text-xl text-gray-300 mb-8">
            Use any technology stack of your choice. Here are some popular domains:
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="py-4 px-6 bg-slate-800/50 border border-cyan-400/30 text-cyan-400 text-center font-semibold hover:bg-cyan-400/10 hover:border-cyan-400 transition-all card-hover"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submission Requirements */}
      <section className="py-20 bg-slate-950 grid-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400">Submission Requirements</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-800/50 border-2 border-cyan-400/30 p-8">
              <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-4">Code Repository</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start space-x-2">
                  <span className="text-cyan-400">•</span>
                  <span>GitHub repository or ZIP file</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-cyan-400">•</span>
                  <span>Complete source code</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-cyan-400">•</span>
                  <span>README with setup instructions</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-cyan-400">•</span>
                  <span>Dependencies and requirements</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-800/50 border-2 border-purple-400/30 p-8">
              <h3 className="text-2xl font-bold orbitron text-purple-400 mb-4">Presentation</h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-start space-x-2">
                  <span className="text-purple-400">•</span>
                  <span>PowerPoint or PDF slides</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-purple-400">•</span>
                  <span>Problem statement & solution</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-purple-400">•</span>
                  <span>Technical architecture</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-purple-400">•</span>
                  <span>Live demo (mandatory)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Tips for Success */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400">Tips for Success</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-purple-500/10 border-2 border-purple-400/50 p-6">
              <h3 className="text-xl font-bold text-purple-400 mb-3">🎯 Focus on Impact</h3>
              <p className="text-gray-300">Choose problems that matter and solutions that scale</p>
            </div>
            <div className="bg-cyan-500/10 border-2 border-cyan-400/50 p-6">
              <h3 className="text-xl font-bold text-cyan-400 mb-3">💪 Divide & Conquer</h3>
              <p className="text-gray-300">Split work efficiently among team members</p>
            </div>
            <div className="bg-purple-500/10 border-2 border-purple-400/50 p-6">
              <h3 className="text-xl font-bold text-purple-400 mb-3">🧪 Test Early</h3>
              <p className="text-gray-300">Don't wait until the end to test your solution</p>
            </div>
            <div className="bg-cyan-500/10 border-2 border-cyan-400/50 p-6">
              <h3 className="text-xl font-bold text-cyan-400 mb-3">🎤 Practice Demo</h3>
              <p className="text-gray-300">Rehearse your presentation before final demo</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold orbitron mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Ready to Innovate?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Form your team and build the future
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/register"
              className="px-12 py-5 bg-gradient-to-r from-cyan-500 via-purple-600 to-pink-600 text-white font-bold uppercase text-xl rounded neon-border btn-hover transform hover:scale-105 transition-transform"
            >
              Register Your Team →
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

export default InnovateX;
