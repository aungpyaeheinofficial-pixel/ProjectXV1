import React, { useState } from 'react';
import { ArrowRight, Zap, Users, CheckCircle, Clock } from 'lucide-react';

const ProjectXLanding = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* Navigation */}
      <nav className="container mx-auto px-8 py-8">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <span className="text-xl font-semibold">ProjectX</span>
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={onGetStarted}
              className="text-gray-600 hover:text-black transition-colors"
            >
              Log in
            </button>
            <button
              onClick={onGetStarted}
              className="px-6 py-2.5 bg-black text-white rounded-full hover:bg-gray-800 transition-all duration-300"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-8 py-32 max-w-7xl">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-7xl md:text-8xl font-bold mb-8 leading-tight">
            Get Projects Done.<br />
            <span className="text-gray-400">No Hiring Needed.</span>
          </h1>
          <p className="text-2xl md:text-3xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto">
            Post a project, get applications, choose a builder, and complete your work.
            <br />No CV. No interviews. No contracts.
          </p>
          <button
            onClick={onGetStarted}
            className="px-12 py-5 bg-black text-white rounded-full text-xl font-medium hover:bg-gray-800 transition-all duration-300 inline-flex items-center gap-3 group"
          >
            Start Now
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-gray-50 py-32">
        <div className="container mx-auto px-8 max-w-7xl">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl font-bold mb-12 text-center">The Problem</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl p-10 border border-gray-200">
                <h3 className="text-2xl font-semibold mb-4">Traditional Hiring</h3>
                <ul className="space-y-3 text-lg text-gray-600">
                  <li>❌ Takes weeks or months</li>
                  <li>❌ Review hundreds of CVs</li>
                  <li>❌ Multiple interview rounds</li>
                  <li>❌ HR processes and contracts</li>
                </ul>
              </div>
              <div className="bg-white rounded-3xl p-10 border border-gray-200">
                <h3 className="text-2xl font-semibold mb-4">Freelance Platforms</h3>
                <ul className="space-y-3 text-lg text-gray-600">
                  <li>❌ Too many freelancers</li>
                  <li>❌ Hard to choose</li>
                  <li>❌ Complex project management</li>
                  <li>❌ Platform fees and escrow</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32">
        <div className="container mx-auto px-8 max-w-7xl">
          <h2 className="text-5xl font-bold mb-20 text-center">How ProjectX Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { num: '1', title: 'Post Project', desc: 'Describe what you need in 1 minute. No payment, no tiers.' },
              { num: '2', title: 'Get Applications', desc: 'Builders apply with their price and timeline. No CVs.' },
              { num: '3', title: 'Choose Builder', desc: 'Pick someone, contact them directly via Telegram or email.' },
              { num: '4', title: 'Complete Work', desc: 'Work gets done. Mark as complete. Done.' }
            ].map((step) => (
              <div key={step.num} className="text-center">
                <div className="w-20 h-20 bg-black text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6">
                  {step.num}
                </div>
                <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
                <p className="text-lg text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-32">
        <div className="container mx-auto px-8 max-w-7xl">
          <h2 className="text-5xl font-bold mb-20 text-center">Why ProjectX?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Zap className="w-8 h-8 text-violet-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Lightning Fast</h3>
              <p className="text-lg text-gray-600">
                Post project in 1 minute. Get applications same day. No waiting.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Work-Focused</h3>
              <p className="text-lg text-gray-600">
                No CV, no portfolio review. Just the project and who can do it.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Clock className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Simple Process</h3>
              <p className="text-lg text-gray-600">
                Post → Apply → Choose → Work → Done. That's it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who Is It For */}
      <section className="py-32">
        <div className="container mx-auto px-8 max-w-7xl">
          <h2 className="text-5xl font-bold mb-20 text-center">Who Is ProjectX For?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-white rounded-3xl p-10 border-2 border-black">
              <h3 className="text-3xl font-bold mb-6">Project Owners</h3>
              <ul className="space-y-4 text-lg">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span>Startup founders who need quick execution</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span>SME owners with one-time projects</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span>Solo entrepreneurs building products</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-3xl p-10 border-2 border-gray-300">
              <h3 className="text-3xl font-bold mb-6">Builders</h3>
              <ul className="space-y-4 text-lg">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span>Developers, designers, marketers</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span>Freelancers looking for clear projects</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span>Anyone who wants to work without CV hassle</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-black text-white py-32">
        <div className="container mx-auto px-8 max-w-4xl text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-2xl text-gray-300 mb-12">
            Join ProjectX and start completing projects today.
          </p>
          <button
            onClick={onGetStarted}
            className="px-12 py-5 bg-white text-black rounded-full text-xl font-medium hover:bg-gray-100 transition-all duration-300 inline-flex items-center gap-3 group"
          >
            Get Started for Free
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-gray-200">
        <div className="container mx-auto px-8 max-w-7xl text-center text-gray-600">
          <p>© 2024 ProjectX. Built for Myanmar and SEA builders.</p>
        </div>
      </footer>
    </div>
  );
};

export default ProjectXLanding;
