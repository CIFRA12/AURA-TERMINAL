import React from 'react'
import { 
  Brain, 
  TrendingUp, 
  Users, 
  Monitor, 
  Zap, 
  BarChart3, 
  Shield, 
  LineChart,
  Activity,
  CheckCircle2,
  Sparkles,
  Radio
} from 'lucide-react'

const LandingPage = () => {
  const pillars = [
    {
      icon: Brain,
      title: 'Agent Intelligence',
      description: 'Persona-based agents deliver live insights from liquidity, macro, and sentiment signals.',
      agents: [
        'Flow Sentinel',
        'Macro Strategist', 
        'Sentiment Oracle',
        'Risk Guardian'
      ],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: BarChart3,
      title: 'Market Analytics',
      description: 'Real-time overlays with heat maps, replay, and alerts powered by Kafka/Redis/Timescale.',
      features: [
        'Heat Maps',
        'Market Replay',
        'Smart Alerts',
        'Live Data Streams'
      ],
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users,
      title: 'Community Link',
      description: 'Authenticated rooms, livestream prep, monetised groups, and feedback loops.',
      features: [
        'Supabase Auth',
        'Live Rooms',
        'Monetisation',
        'Community Feedback'
      ],
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: Monitor,
      title: 'Desktop Shell',
      description: 'Electron app mirroring the web terminal for offline testing before release.',
      features: [
        'Desktop Parity',
        'Offline Testing',
        'Dev Shell',
        'Pre-release QA'
      ],
      gradient: 'from-orange-500 to-red-500'
    }
  ]

  const statusHighlights = [
    {
      icon: CheckCircle2,
      title: 'AgentRuns GraphQL Online',
      description: 'Insight cards ready to replace placeholders',
      status: 'live'
    },
    {
      icon: CheckCircle2,
      title: 'Onboarding Complete',
      description: 'Preferences written to Supabase metadata',
      status: 'live'
    },
    {
      icon: Activity,
      title: 'Community Surfaces',
      description: 'Awaiting backend endpoints',
      status: 'progress'
    },
    {
      icon: Monitor,
      title: 'Electron Dev Shell',
      description: 'Desktop parity ensured, packaging strategy pending',
      status: 'progress'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          {/* Badge */}
          <div className="flex justify-center mb-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-aura-500/10 border border-aura-500/20 text-aura-400">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">AI-Native Market Terminal</span>
            </div>
          </div>

          {/* Main Heading */}
          <div className="text-center space-y-6 animate-fade-in-up">
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight">
              <span className="gradient-text">AURA A2.0</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed">
              The next-generation market terminal that <span className="text-white font-semibold">outclasses legacy charting suites</span> with AI-powered intelligence, real-time analytics, and community collaboration.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <button className="px-8 py-4 bg-gradient-to-r from-aura-600 to-purple-600 rounded-lg font-semibold text-lg hover:scale-105 transition-transform glow-effect">
                Get Early Access
              </button>
              <button className="px-8 py-4 bg-slate-800 border border-slate-700 rounded-lg font-semibold text-lg hover:bg-slate-700 transition-colors">
                View Documentation
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 animate-fade-in">
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text">4</div>
              <div className="text-slate-500 mt-2">Core Pillars</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text">AI</div>
              <div className="text-slate-500 mt-2">Powered Agents</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text">24/7</div>
              <div className="text-slate-500 mt-2">Real-time Data</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text">∞</div>
              <div className="text-slate-500 mt-2">Possibilities</div>
            </div>
          </div>
        </div>
      </div>

      {/* Pillars Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built on <span className="gradient-text">Four Pillars</span>
          </h2>
          <p className="text-slate-400 text-lg">
            A unified platform combining intelligence, analytics, community, and desktop power
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon
            return (
              <div 
                key={index}
                className="group relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 hover:border-aura-500/50 transition-all duration-300 card-glow"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${pillar.gradient} mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-3">{pillar.title}</h3>
                <p className="text-slate-400 mb-6">{pillar.description}</p>
                
                <div className="space-y-2">
                  {(pillar.agents || pillar.features).map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-slate-300">
                      <Zap className="w-4 h-4 text-aura-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Status Highlights */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 mb-6">
            <Radio className="w-4 h-4 animate-pulse" />
            <span className="text-sm font-medium">Development Status</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Current Progress</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Real-time updates on AURA A2.0 development milestones
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {statusHighlights.map((item, index) => {
            const Icon = item.icon
            return (
              <div 
                key={index}
                className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-aura-500/30 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${
                    item.status === 'live' 
                      ? 'bg-green-500/10 text-green-400' 
                      : 'bg-yellow-500/10 text-yellow-400'
                  }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        item.status === 'live'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {item.status === 'live' ? 'Live' : 'In Progress'}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm">{item.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Tech Stack Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-gradient-to-br from-aura-500/10 to-purple-500/10 border border-aura-500/20 rounded-2xl p-12">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              <span className="gradient-text">Powered by Modern Tech</span>
            </h2>
            <p className="text-slate-400 text-lg">
              Built with industry-leading technologies for performance and scalability
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'GraphQL', desc: 'Agent APIs' },
              { name: 'Kafka', desc: 'Data Streaming' },
              { name: 'Redis', desc: 'Real-time Cache' },
              { name: 'Timescale', desc: 'Time Series DB' },
              { name: 'Supabase', desc: 'Auth & Data' },
              { name: 'Electron', desc: 'Desktop App' },
              { name: 'React', desc: 'UI Framework' },
              { name: 'AI Agents', desc: 'Intelligence' }
            ].map((tech, i) => (
              <div key={i} className="text-center">
                <div className="text-xl font-bold text-white mb-1">{tech.name}</div>
                <div className="text-sm text-slate-500">{tech.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="relative overflow-hidden bg-gradient-to-br from-aura-600 to-purple-600 rounded-2xl p-12 md:p-16 text-center">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:2rem_2rem]" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to experience the future?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join the waitlist and be among the first to access AURA A2.0 when it launches.
            </p>
            <button className="px-12 py-4 bg-white text-aura-600 rounded-lg font-bold text-lg hover:scale-105 transition-transform shadow-xl">
              Join Waitlist
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-2xl font-bold gradient-text">AURA A2.0</div>
            <div className="text-slate-500 text-sm">
              © 2025 AURA. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
