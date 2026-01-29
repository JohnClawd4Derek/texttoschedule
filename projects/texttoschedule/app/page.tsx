"use client";

import Link from "next/link";
import { Calendar, Sparkles, Download, Clock, ArrowRight, Check } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-blue-500" />
            <span className="font-bold text-xl">TextToSchedule</span>
          </div>
          <Link
            href="/app"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Try Free
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-400">Powered by AI</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            Turn Any Text Into<br />Calendar Events
          </h1>
          
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Paste emails, meeting notes, or any text. Our AI extracts dates, times, 
            and details — then adds them to your calendar in seconds.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/app"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
            >
              See How It Works
            </a>
          </div>
          
          <p className="text-gray-500 text-sm mt-4">
            No credit card required • 10 free parses
          </p>
        </div>
      </section>

      {/* Demo Preview */}
      <section className="pb-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800/50 rounded-2xl border border-gray-700 p-6 md:p-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="text-sm text-gray-500 mb-2">📝 Input</div>
                <div className="bg-gray-900/50 rounded-lg p-4 text-gray-300 text-sm font-mono">
                  Hey! Let&apos;s meet tomorrow at 2pm for coffee at Blue Bottle on Market St. 
                  Also, don&apos;t forget the team standup on Friday at 10am via Zoom.
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-2">📅 Output</div>
                <div className="space-y-2">
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                    <div className="font-medium">Coffee Meeting</div>
                    <div className="text-sm text-gray-400">Tomorrow, 2:00 PM</div>
                    <div className="text-sm text-gray-500">📍 Blue Bottle, Market St</div>
                  </div>
                  <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
                    <div className="font-medium">Team Standup</div>
                    <div className="text-sm text-gray-400">Friday, 10:00 AM</div>
                    <div className="text-sm text-gray-500">🎥 Zoom Meeting</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 bg-gray-800/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📋</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">1. Paste Text</h3>
              <p className="text-gray-400">
                Copy any text containing event information — emails, messages, notes.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">2. AI Extracts</h3>
              <p className="text-gray-400">
                Our AI identifies dates, times, locations, and creates structured events.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">3. Export</h3>
              <p className="text-gray-400">
                Add to Google Calendar, Apple Calendar, or download as ICS file.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Features
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: "🧠", title: "Smart Extraction", desc: "Understands natural language, handles multiple events" },
              { icon: "🔗", title: "Video Link Detection", desc: "Auto-detects Zoom, Meet, Teams links" },
              { icon: "🌍", title: "Timezone Support", desc: "Works with any timezone, converts automatically" },
              { icon: "📤", title: "Multiple Exports", desc: "Google Calendar, Apple Calendar, ICS files" },
              { icon: "🔒", title: "Privacy First", desc: "We never store your text or events" },
              { icon: "⚡", title: "Instant Results", desc: "Get your events in under 3 seconds" },
            ].map((feature, i) => (
              <div key={i} className="flex gap-4 p-4 rounded-xl bg-gray-800/30 border border-gray-800">
                <div className="text-2xl">{feature.icon}</div>
                <div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 bg-gray-800/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">
            Simple Pricing
          </h2>
          <p className="text-center text-gray-400 mb-12">
            Start free, upgrade when you need more
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {/* Free */}
            <div className="p-6 rounded-2xl bg-gray-800/50 border border-gray-700">
              <h3 className="text-xl font-semibold mb-2">Free</h3>
              <div className="text-3xl font-bold mb-4">$0</div>
              <ul className="space-y-3 mb-6">
                {["10 parses total", "All export options", "Basic support"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <Check className="w-4 h-4 text-green-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/app"
                className="block w-full text-center py-3 rounded-lg bg-gray-700 hover:bg-gray-600 font-medium transition-colors"
              >
                Get Started
              </Link>
            </div>
            
            {/* Pro */}
            <div className="p-6 rounded-2xl bg-blue-600/20 border border-blue-500/30">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-xl font-semibold">Pro</h3>
                <span className="text-xs bg-blue-500 px-2 py-0.5 rounded-full">POPULAR</span>
              </div>
              <div className="text-3xl font-bold mb-4">$3<span className="text-lg text-gray-400">/month</span></div>
              <ul className="space-y-3 mb-6">
                {["Unlimited parses", "All export options", "Priority support", "API access"].map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <Check className="w-4 h-4 text-blue-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/app"
                className="block w-full text-center py-3 rounded-lg bg-blue-600 hover:bg-blue-700 font-medium transition-colors"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Save Time?
          </h2>
          <p className="text-gray-400 mb-8">
            Stop manually creating calendar events. Let AI do it for you.
          </p>
          <Link
            href="/app"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105"
          >
            Try TextToSchedule Free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-500" />
            <span className="font-semibold">TextToSchedule</span>
          </div>
          <div className="text-sm text-gray-500">
            © {new Date().getFullYear()} TextToSchedule. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
