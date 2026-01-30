import React from 'react';

const Prizes = () => {
  const prizes = [
    {
      position: 'Winner',
      icon: '🥇',
      color: 'cyan',
      prize: '₹50,000',
      rewards: ['Cash Prize', 'Winner Certificate', 'Trophy', 'Goodies'],
    },
    {
      position: 'Runner-up',
      icon: '🥈',
      color: 'purple',
      prize: '₹30,000',
      rewards: ['Cash Prize', 'Runner-up Certificate', 'Trophy', 'Goodies'],
    },
    {
      position: 'Second Runner-up',
      icon: '🥉',
      color: 'cyan',
      prize: '₹20,000',
      rewards: ['Cash Prize', 'Certificate', 'Medal', 'Goodies'],
    },
  ];

  const specialAwards = [
    { title: 'Best Innovation', icon: '💡', prize: '₹10,000', color: 'purple' },
    { title: 'Best UI/UX', icon: '🎨', prize: '₹10,000', color: 'cyan' },
    { title: 'Most Impactful Solution', icon: '🌟', prize: '₹10,000', color: 'purple' },
    { title: 'Best Presentation', icon: '🎤', prize: '₹5,000', color: 'cyan' },
  ];

  const perks = [
    { title: 'Participation Certificates', icon: '🎓', desc: 'For all participants' },
    { title: 'Networking Opportunities', icon: '🤝', desc: 'Connect with industry experts' },
    { title: 'Mentorship Sessions', icon: '👨‍🏫', desc: 'Learn from professionals' },
    { title: 'Job/Internship Opportunities', icon: '💼', desc: 'For top performers' },
    { title: 'Tech Swag & Goodies', icon: '🎁', desc: 'T-shirts, stickers, and more' },
    { title: 'Media Coverage', icon: '📸', desc: 'Featured on social media' },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-slate-950 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 grid-background opacity-30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in">
            <div className="text-7xl mb-6 float">🏆</div>
            <h1 className="text-5xl md:text-7xl font-black orbitron mb-6">
              <span className="bg-gradient-to-r from-cyan-400 via-yellow-400 to-purple-500 bg-clip-text text-transparent">
                Prizes & Rewards
              </span>
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Exciting cash prizes, certificates, and recognition await the winners
            </p>
          </div>
        </div>
      </section>

      {/* Main Prizes */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400 text-center">
            Main Prizes
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {prizes.map((item, index) => (
              <div
                key={index}
                className={`bg-slate-800/50 border-4 ${
                  item.color === 'cyan' ? 'border-cyan-400/50' : 'border-purple-400/50'
                } p-8 text-center card-hover transform ${
                  index === 0 ? 'md:scale-110 md:-translate-y-4' : ''
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-8xl mb-6 float">{item.icon}</div>
                <h3 className={`text-3xl font-bold orbitron mb-4 ${
                  item.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'
                }`}>
                  {item.position}
                </h3>
                <div className={`text-5xl font-black orbitron mb-6 ${
                  item.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'
                } neon-text`}>
                  {item.prize}
                </div>
                <div className="space-y-3">
                  {item.rewards.map((reward, idx) => (
                    <div
                      key={idx}
                      className={`py-2 px-4 border ${
                        item.color === 'cyan' 
                          ? 'border-cyan-400/30 text-cyan-400' 
                          : 'border-purple-400/30 text-purple-400'
                      }`}
                    >
                      {reward}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Total Prize Pool */}
      <section className="py-20 bg-slate-950 grid-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-4 border-cyan-400 p-12">
            <h2 className="text-3xl font-bold orbitron text-gray-300 mb-4">
              Total Prize Pool
            </h2>
            <div className="text-7xl md:text-8xl font-black orbitron text-cyan-400 neon-text mb-4">
              ₹1,45,000
            </div>
            <p className="text-xl text-gray-300">
              Plus certificates, trophies, and exciting goodies for all participants!
            </p>
          </div>
        </div>
      </section>

      {/* Special Awards */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400 text-center">
            Special Awards
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialAwards.map((award, index) => (
              <div
                key={index}
                className={`bg-slate-800/50 border-2 ${
                  award.color === 'cyan' ? 'border-cyan-400/30' : 'border-purple-400/30'
                } p-6 text-center card-hover`}
              >
                <div className="text-6xl mb-4">{award.icon}</div>
                <h3 className={`text-xl font-bold orbitron mb-3 ${
                  award.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'
                }`}>
                  {award.title}
                </h3>
                <div className={`text-3xl font-bold ${
                  award.color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'
                }`}>
                  {award.prize}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Perks */}
      <section className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400 text-center">
            Additional Perks
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-cyan-400/30 p-6 card-hover group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
                  {perk.icon}
                </div>
                <h3 className="text-xl font-bold orbitron text-cyan-400 mb-2">
                  {perk.title}
                </h3>
                <p className="text-gray-400">{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section className="py-20 bg-slate-900 noise">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold orbitron mb-6 text-purple-400">
              Certificates for All
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto mb-8"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 border-2 border-purple-400/30 p-8 text-center">
              <div className="text-6xl mb-4">🎓</div>
              <h3 className="text-2xl font-bold orbitron text-purple-400 mb-3">
                Participation
              </h3>
              <p className="text-gray-300">
                Every participant receives a participation certificate
              </p>
            </div>

            <div className="bg-slate-800/50 border-2 border-cyan-400/30 p-8 text-center">
              <div className="text-6xl mb-4">🏅</div>
              <h3 className="text-2xl font-bold orbitron text-cyan-400 mb-3">
                Winners
              </h3>
              <p className="text-gray-300">
                Top 3 receive special winner certificates
              </p>
            </div>

            <div className="bg-slate-800/50 border-2 border-purple-400/30 p-8 text-center">
              <div className="text-6xl mb-4">⭐</div>
              <h3 className="text-2xl font-bold orbitron text-purple-400 mb-3">
                Special Awards
              </h3>
              <p className="text-gray-300">
                Category winners get special recognition certificates
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold orbitron mb-6">
            <span className="bg-gradient-to-r from-cyan-400 via-yellow-400 to-purple-500 bg-clip-text text-transparent">
              Ready to Win Big?
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Register now and compete for amazing prizes and recognition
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

export default Prizes;
