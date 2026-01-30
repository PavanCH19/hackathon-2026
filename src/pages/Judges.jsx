import React from 'react';

const Judges = () => {
  const judges = [
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Chief Technology Officer',
      expertise: 'AI & Machine Learning',
      company: 'Tech Innovations Ltd.',
      image: '👨‍💼',
      color: 'cyan',
    },
    {
      name: 'Priya Sharma',
      role: 'Senior Software Engineer',
      expertise: 'Full Stack Development',
      company: 'Global Tech Solutions',
      image: '👩‍💻',
      color: 'purple',
    },
    {
      name: 'Arjun Mehta',
      role: 'Startup Founder & CEO',
      expertise: 'Product Innovation',
      company: 'InnovateTech Startup',
      image: '👨‍💼',
      color: 'cyan',
    },
    {
      name: 'Prof. Anjali Verma',
      role: 'Head of Department',
      expertise: 'Computer Science',
      company: 'Engineering College',
      image: '👩‍🏫',
      color: 'purple',
    },
    {
      name: 'Vikram Singh',
      role: 'Technical Architect',
      expertise: 'Cloud & DevOps',
      company: 'Enterprise Solutions Inc.',
      image: '👨‍💼',
      color: 'cyan',
    },
    {
      name: 'Neha Patel',
      role: 'UX/UI Lead Designer',
      expertise: 'Design & User Experience',
      company: 'Creative Design Studio',
      image: '👩‍🎨',
      color: 'purple',
    },
  ];

  const mentors = [
    { name: 'Industry Experts', icon: '🧑‍💼', count: '10+' },
    { name: 'Faculty Advisors', icon: '👨‍🏫', count: '8+' },
    { name: 'Startup Founders', icon: '🚀', count: '5+' },
    { name: 'Alumni Mentors', icon: '🎓', count: '12+' },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in">
            <div className="text-7xl mb-6 float">⚖️</div>
            <h1 className="text-5xl md:text-7xl font-black orbitron mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Judges & Mentors
              </span>
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Learn from and be evaluated by industry leaders, technical experts, and experienced professionals
            </p>
          </div>
        </div>
      </section>

      {/* Judges Section */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400 text-center">
            Our Esteemed Judges
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {judges.map((judge, index) => (
              <div
                key={index}
                className={`bg-slate-800/50 border-2 ${
                  judge.color === 'cyan' ? 'border-cyan-400/30' : 'border-purple-400/30'
                } p-8 card-hover group`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Avatar */}
                <div className={`w-24 h-24 mx-auto mb-6 ${
                  judge.color === 'cyan' ? 'bg-cyan-500/20 border-cyan-400' : 'bg-purple-500/20 border-purple-400'
                } border-4 rounded-full flex items-center justify-center text-5xl group-hover:scale-110 transition-transform`}>
                  {judge.image}
                </div>

                {/* Info */}
                <h3 className={`text-2xl font-bold orbitron mb-2 text-center ${
                  judge.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'
                }`}>
                  {judge.name}
                </h3>
                
                <p className="text-gray-300 text-center font-semibold mb-2">{judge.role}</p>
                
                <div className="text-center mb-4">
                  <span className={`inline-block px-4 py-1 border ${
                    judge.color === 'cyan' 
                      ? 'border-cyan-400/50 text-cyan-400' 
                      : 'border-purple-400/50 text-purple-400'
                  } text-sm`}>
                    {judge.expertise}
                  </span>
                </div>

                <p className="text-gray-400 text-center text-sm">{judge.company}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Judging Criteria */}
      <section className="py-20 bg-slate-950 grid-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400 text-center">
            Evaluation Parameters
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 border-l-4 border-cyan-400 p-8">
              <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-4">
                Technical Excellence
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start space-x-2">
                  <span className="text-cyan-400">•</span>
                  <span>Code quality and architecture</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-cyan-400">•</span>
                  <span>Algorithm efficiency</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-cyan-400">•</span>
                  <span>Problem-solving approach</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-cyan-400">•</span>
                  <span>Best practices implementation</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-800/50 border-l-4 border-purple-400 p-8">
              <h3 className="text-2xl font-bold orbitron text-purple-400 mb-4">
                Innovation & Impact
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start space-x-2">
                  <span className="text-purple-400">•</span>
                  <span>Originality of solution</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-purple-400">•</span>
                  <span>Real-world applicability</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-purple-400">•</span>
                  <span>Potential impact</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-purple-400">•</span>
                  <span>Creative thinking</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-800/50 border-l-4 border-cyan-400 p-8">
              <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-4">
                User Experience
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start space-x-2">
                  <span className="text-cyan-400">•</span>
                  <span>Interface design</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-cyan-400">•</span>
                  <span>Usability and accessibility</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-cyan-400">•</span>
                  <span>User flow and navigation</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-cyan-400">•</span>
                  <span>Visual appeal</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-800/50 border-l-4 border-purple-400 p-8">
              <h3 className="text-2xl font-bold orbitron text-purple-400 mb-4">
                Presentation
              </h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start space-x-2">
                  <span className="text-purple-400">•</span>
                  <span>Clarity of explanation</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-purple-400">•</span>
                  <span>Demo effectiveness</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-purple-400">•</span>
                  <span>Communication skills</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-purple-400">•</span>
                  <span>Q&A handling</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mentors */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400 text-center">
            Mentorship Team
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 text-center mb-12 max-w-3xl mx-auto">
            Get guidance from experienced mentors throughout the hackathon
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mentors.map((mentor, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border-2 border-cyan-400/30 p-8 text-center card-hover"
              >
                <div className="text-6xl mb-4">{mentor.icon}</div>
                <div className="text-4xl font-bold orbitron text-cyan-400 mb-2">{mentor.count}</div>
                <h3 className="text-xl font-semibold text-gray-300">{mentor.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Our Judges */}
      <section className="py-20 bg-slate-950 noise">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400 text-center">
            Why Our Panel Matters
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 border-2 border-purple-400/30 p-8 text-center">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold orbitron text-purple-400 mb-3">
                Industry Standards
              </h3>
              <p className="text-gray-300">
                Evaluation based on real-world industry requirements and best practices
              </p>
            </div>

            <div className="bg-slate-800/50 border-2 border-cyan-400/30 p-8 text-center">
              <div className="text-5xl mb-4">🌟</div>
              <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-3">
                Diverse Expertise
              </h3>
              <p className="text-gray-300">
                Wide range of specializations ensures comprehensive evaluation
              </p>
            </div>

            <div className="bg-slate-800/50 border-2 border-purple-400/30 p-8 text-center">
              <div className="text-5xl mb-4">💡</div>
              <h3 className="text-2xl font-bold orbitron text-purple-400 mb-3">
                Constructive Feedback
              </h3>
              <p className="text-gray-300">
                Valuable insights and suggestions for improvement from experts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold orbitron mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Ready to Impress?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Showcase your skills to industry leaders and tech experts
          </p>
          <a
            href="/register"
            className="inline-block px-12 py-5 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold uppercase text-xl rounded neon-border btn-hover transform hover:scale-105 transition-transform"
          >
            Register Now →
          </a>
        </div>
      </section>
    </div>
  );
};

export default Judges;
