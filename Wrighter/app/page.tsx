"use client"
import { Music, Code, FileText, Palette } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const features = [
    {
      icon: Music,
      title: "Music",
      description: "Curate and explore your musical journey",
      gradient: "from-purple-500/20 to-pink-500/20",
      hover: "hover:from-purple-500/30 hover:to-pink-500/30",
      iconColor: "text-purple-400",
      glowColor: "shadow-purple-500/50",
      location: "/music"
    },
    {
      icon: Code,
      title: "Code Learnings",
      description: "Master programming with interactive lessons",
      gradient: "from-blue-500/20 to-cyan-500/20",
      hover: "hover:from-blue-500/30 hover:to-cyan-500/30",
      location: "/code",
      iconColor: "text-blue-400",
      glowColor: "shadow-blue-500/50"
    },
    {
      icon: FileText,
      title: "Notes",
      description: "Organize thoughts and ideas seamlessly",
      gradient: "from-emerald-500/20 to-teal-500/20",
      hover: "hover:from-emerald-500/30 hover:to-teal-500/30",
      iconColor: "text-emerald-400",
      location: "/notes",
      glowColor: "shadow-emerald-500/50"
    },
    {
      icon: Palette,
      title: "Canvas",
      description: "Unleash creativity with digital artistry",
      gradient: "from-orange-500/20 to-red-500/20",
      hover: "hover:from-orange-500/30 hover:to-red-500/30",
      iconColor: "text-orange-400",
      location: "/canvas",
      glowColor: "shadow-orange-500/50"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-900/40 via-black to-blue-800/40 text-white overflow-hidden">
      {/* Animated background elements */}
      

      

      {/* Hero Section */}
      <main className="relative z-10 container mx-auto px-8 py-20">
        <div className="text-center mb-16 space-y-6">
          <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent animate-fadeIn">
            Your Creative Hub
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            One platform, infinite possibilities. Create, learn, and express yourself.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-4  max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
              onClick={()=>router.push(`${feature.location}`)}
                key={feature.title}
                className={`group w-[18vw] h-[16vw] relative p-8 rounded-2xl backdrop-blur-lg bg-gradient-to-br ${feature.gradient} ${feature.hover} border border-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl ${feature.glowColor} cursor-pointer`}
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/0 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-8 h-8 ${feature.iconColor}`} />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:text-white transition-colors">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                    {feature.description}
                  </p>
                  
                  <div className="mt-10 flex items-center   justify-center text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <span className={`${feature.iconColor}  ` }>Get Started</span>
                    <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <style jsx>{`
        
      `}</style>
    </div>
  );
}