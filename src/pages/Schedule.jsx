import React from 'react';

const Schedule = () => {
  const schedule = [
    { time: '09:00 AM', event: 'Inauguration', icon: '🎉', desc: 'Opening ceremony and welcome address' },
    { time: '09:30 AM', event: 'CodeSprint Begins', icon: '⚡', desc: 'DSA competition kicks off' },
    { time: '11:00 AM', event: 'CodeSprint Ends', icon: '✅', desc: 'Submit your solutions' },
    { time: '11:30 AM', event: 'BugBusters Begins', icon: '🐞', desc: 'Debugging challenge starts' },
    { time: '12:30 PM', event: 'BugBusters Ends', icon: '✅', desc: 'Final bug fixes submitted' },
    { time: '01:00 PM', event: 'Lunch Break', icon: '🍽️', desc: 'Refreshments and networking' },
    { time: '02:00 PM', event: 'Hackathon Development', icon: '💻', desc: 'InnovateX coding session' },
    { time: '05:00 PM', event: 'Final Presentations', icon: '🎤', desc: 'Teams present their projects' },
    { time: '06:00 PM', event: 'Results & Closing', icon: '🏆', desc: 'Winners announcement and prizes' },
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
                Event Schedule
              </span>
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A full day packed with exciting competitions, innovation, and networking
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-400 via-purple-500 to-cyan-400"></div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {schedule.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Content Card */}
                  <div
                    className={`w-full md:w-5/12 ${
                      index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'
                    } slide-in-${index % 2 === 0 ? 'left' : 'right'}`}
                  >
                    <div className="bg-slate-800/50 border-2 border-cyan-400/30 p-6 card-hover">
                      <div className="text-cyan-400 font-bold text-lg mb-2">{item.time}</div>
                      <h3 className="text-2xl font-bold orbitron text-white mb-2">{item.event}</h3>
                      <p className="text-gray-400">{item.desc}</p>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="hidden md:flex w-2/12 justify-center">
                    <div className="relative">
                      <div className="w-16 h-16 bg-slate-900 border-4 border-cyan-400 rounded-full flex items-center justify-center text-3xl z-10 animate-pulse">
                        {item.icon}
                      </div>
                      <div className="absolute inset-0 w-16 h-16 bg-cyan-400/20 rounded-full blur-lg"></div>
                    </div>
                  </div>

                  {/* Empty Space */}
                  <div className="hidden md:block w-5/12"></div>

                  {/* Mobile Icon */}
                  <div className="md:hidden text-5xl my-4">{item.icon}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Important Notes */}
      <section className="py-20 bg-slate-950 grid-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold orbitron mb-6 text-cyan-400 text-center">
            Important Notes
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto mb-12"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 border-l-4 border-cyan-400 p-6">
              <h3 className="text-xl font-bold text-cyan-400 mb-3">⏰ Timing</h3>
              <p className="text-gray-300">
                Please arrive 15 minutes before your scheduled event. Late entries may not be permitted.
              </p>
            </div>

            <div className="bg-slate-800/50 border-l-4 border-purple-400 p-6">
              <h3 className="text-xl font-bold text-purple-400 mb-3">📱 Registration</h3>
              <p className="text-gray-300">
                Complete your registration and collect your participant ID at the registration desk.
              </p>
            </div>

            <div className="bg-slate-800/50 border-l-4 border-cyan-400 p-6">
              <h3 className="text-xl font-bold text-cyan-400 mb-3">💻 Equipment</h3>
              <p className="text-gray-300">
                Bring your own laptop with necessary software pre-installed. Power outlets will be available.
              </p>
            </div>

            <div className="bg-slate-800/50 border-l-4 border-purple-400 p-6">
              <h3 className="text-xl font-bold text-purple-400 mb-3">📋 Rules</h3>
              <p className="text-gray-300">
                Familiarize yourself with competition rules. Violations will lead to disqualification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="slide-in-left">
              <div className="text-5xl md:text-6xl font-bold orbitron text-cyan-400 mb-2">9</div>
              <div className="text-gray-400 uppercase tracking-wider">Total Hours</div>
            </div>
            <div className="slide-in-left" style={{ animationDelay: '0.1s' }}>
              <div className="text-5xl md:text-6xl font-bold orbitron text-purple-400 mb-2">3</div>
              <div className="text-gray-400 uppercase tracking-wider">Competitions</div>
            </div>
            <div className="slide-in-right" style={{ animationDelay: '0.2s' }}>
              <div className="text-5xl md:text-6xl font-bold orbitron text-cyan-400 mb-2">9</div>
              <div className="text-gray-400 uppercase tracking-wider">Events</div>
            </div>
            <div className="slide-in-right" style={{ animationDelay: '0.3s' }}>
              <div className="text-5xl md:text-6xl font-bold orbitron text-purple-400 mb-2">1</div>
              <div className="text-gray-400 uppercase tracking-wider">Epic Day</div>
            </div>
          </div>
        </div>
      </section>

      {/* Download Schedule */}
      <section className="py-20 bg-gradient-to-b from-slate-950 to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold orbitron mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Stay Updated
            </span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Mark your calendar and don't miss any event
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="px-12 py-5 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold uppercase text-xl rounded neon-border btn-hover transform hover:scale-105 transition-transform">
              Add to Calendar
            </button>
            <button className="px-12 py-5 border-2 border-cyan-400 text-cyan-400 font-bold uppercase text-xl rounded hover:bg-cyan-400/10 transition-all">
              Download PDF
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Schedule;
