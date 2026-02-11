import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';

import {
  Play,
  Mail,
  Check,
  ChevronDown,
  Video,
  Clock,
  Code,
  AlertTriangle,
} from 'lucide-react';

const navigate = (path: string) => {
  window.location.href = path;
};

const PrettyCard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const cardRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      cardRef.current.style.setProperty('--mouse-x', `${x}`);
      cardRef.current.style.setProperty('--mouse-y', `${y}`);
    }
  };

  return (
    <div className="pretty-card-container group" onMouseMove={handleMouseMove}>
      <div className="pretty-card" ref={cardRef}>
        {children}
      </div>
    </div>
  );
};

const CodeHeroSection: React.FC = () => {
  const [displayedCode, setDisplayedCode] = React.useState('');

  const [renderStatus, setRenderStatus] = React.useState('Rendering...');

  React.useEffect(() => {
    const codeLines = [
      'export default function Video() {',
      '  return (',
      '    <div className="scene">',
      '      <h1>Animate your code</h1>',
      '      <p>Beautiful videos in seconds</p>',
      '    </div>',
      '  )',
      '}',
    ];

    const fullCode = codeLines.join('\n');
    let currentIndex = 0;

    const typeInterval = setInterval(() => {
      if (currentIndex <= fullCode.length) {
        setDisplayedCode(fullCode.substring(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => setRenderStatus('Rendered!'), 1000);
      }
    }, 30);

    return () => clearInterval(typeInterval);
  }, []);

  return (
    <section className="relative min-h-screen bg-[#0f172a] overflow-hidden flex items-center pt-16">
      {/* Subtle grid background */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold bg-gradient-to-r from-[#6366f1] to-[#22d3ee] bg-clip-text text-transparent mb-6 leading-tight font-['Roboto']">
                Create beautiful code animations
              </h1>

              <p className="text-xl md:text-2xl text-[#94a3b8] mb-8 leading-relaxed">
                Turn your code into stunning animated videos. Perfect for
                tutorials, demos, and technical content.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={() =>
                    navigate('/downloads')
                  }
                  className="bg-white text-[#0f172a] hover:bg-gray-100 px-8 py-4 rounded font-bold text-lg shadow-lg transition-all duration-200 hover:scale-105"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Start Creating
                </Button>
              </div>

              <div className="mt-8 flex flex-wrap gap-4 text-sm text-[#94a3b8] font-mono">
                <div className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Support for many languages and frameworks</span>
                </div>
                <span className="text-green-400">|</span>
                <div className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Face-cam support</span>
                </div>
              </div>
            </motion.div>

            {/* Right: Animated code preview */}
            <div className="relative">
              <PrettyCard>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="relative"
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border-subtle bg-gradient-to-br from-purple-900/20 to-cyan-900/20 backdrop-blur-sm">
                    {/* Code editor header */}
                    <div className="flex items-center gap-2 px-4 py-3 bg-synapse-surface/80 border-b border-border-subtle">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-green-500/80" />
                      </div>
                      <span className="text-xs text-text-tertiary ml-2">
                        Video.tsx
                      </span>
                    </div>

                    {/* Code content */}
                    <div className="p-6 font-mono text-sm">
                      <pre className="text-text-primary">
                        <code>
                          {displayedCode}
                          <span className="inline-block w-2 h-5 bg-synapse-primary animate-pulse ml-0.5" />
                        </code>
                      </pre>
                    </div>

                    {/* Glow effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-synapse-primary/10 via-transparent to-cyan-500/10 pointer-events-none" />
                  </div>

                  {/* Floating UI preview */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="absolute -bottom-6 -right-6  bg-[#1e293b] border border-border-subtle rounded-xl p-4 shadow-xl"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-synapse-primary to-cyan-500 flex items-center justify-center">
                        <Video className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-text-primary">
                          {renderStatus}
                        </div>
                        <div className="text-xs text-text-tertiary">
                          1080p • 30fps
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </PrettyCard>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <ChevronDown className="w-6 h-6 text-text-tertiary animate-bounce" />
      </motion.div>
    </section>
  );
};

const DeveloperTutorialProblemSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0f172a] to-[#1e293b]/50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl pb-1 md:text-5xl font-bold mb-6 font-['Roboto'] bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Making devlogs and writing code is even harder
            </h2>
            <p className="text-xl text-[#94a3b8] max-w-3xl mx-auto leading-relaxed">
              Every developer knows this pain: you build something amazing, then
              realize you need to explain it. But recreating your work for a
              tutorial is nearly impossible.
            </p>
          </motion.div>
        </div>

        {/* The Problem Visualization */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="bg-[#1e293b] border border-red-500/30 rounded-xl p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <AlertTriangle className="w-6 h-6 text-red-400" />
              </div>

              <h3 className="text-2xl font-bold text-white mb-6 font-['Roboto'] flex items-center gap-3">
                <Clock className="w-6 h-6 text-red-400" />
                The Real-Time Recording Trap
              </h3>

              <div className="space-y-4 text-[#94a3b8]">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0" />
                  <p>
                    You must record while actively coding, thinking, and
                    explaining
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0" />
                  <p>Every mistake, typo, or "um" ends up in the final video</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0" />
                  <p>You can't pause to think without awkward silence</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-2 flex-shrink-0" />
                  <p>
                    Redoing sections means starting the entire recording over
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
                <p className="text-red-300 text-sm font-mono">
                  Result: Hours of recording for minutes of usable content
                </p>
              </div>
            </div>
          </motion.div>

          <PrettyCard>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Frustrated Developer Illustration */}
              <div className="bg-[#0d1117] border border-[#334155] rounded-xl p-6 relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs text-[#8b949e]">
                    OBS Studio - Recording...
                  </span>
                  <div className="ml-auto flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-xs text-red-400">REC</span>
                  </div>
                </div>

                <div className="font-mono text-sm space-y-2">
                  <div className="text-[#8b949e]">
                    // Trying to explain while coding...
                  </div>
                  <div className="text-white">
                    <span className="text-[#ff7b72]">function</span>{' '}
                    <span className="text-[#d2a8ff]">calculateTax</span>
                    <span className="text-red-400">(</span>
                    <span className="animate-pulse">|</span>
                  </div>
                  <div className="text-[#8b949e] text-xs italic">
                    "Uh... wait, let me think about this parameter..."
                  </div>
                  <div className="text-[#8b949e] text-xs italic">
                    "Actually, let me restart this function..."
                  </div>
                  <div className="text-red-400 text-xs">
                    *deletes everything and starts over*
                  </div>
                </div>

                <div className="absolute -bottom-2 -right-2 bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold transform rotate-12">
                  Take #47
                </div>
              </div>
            </motion.div>
          </PrettyCard>
        </div>

        {/* The Solution */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center p-1 rounded-full"
          >
            <div className="bg-white rounded-full p-3">
              <ChevronDown className="w-6 h-6 text-[#6366f1]" />
            </div>
          </motion.div>
        </div>

        {/* Synapse Solution */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="bg-[#0d1117] border border-[#6366f1]/50 rounded-xl p-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1]/5 to-[#22d3ee]/5" />

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-xs text-[#8b949e]">Synapse Studio</span>
                </div>

                <div className="font-mono text-sm space-y-2">
                  <div className="text-[#8b949e]">
                    // Your finished code (already perfect!)
                  </div>
                  <div className="text-white">
                    <span className="text-[#ff7b72]">function</span>{' '}
                    <span className="text-[#d2a8ff]">calculateTax</span>
                    <span className="text-white">(</span>
                    <span className="text-[#ffa657]">income</span>
                    <span className="text-white">, </span>
                    <span className="text-[#ffa657]">rate</span>
                    <span className="text-white">) {'{'}</span>
                  </div>
                  <div className="pl-4 text-white">
                    <span className="text-[#ff7b72]">return</span>{' '}
                    <span className="text-[#ffa657]">income</span>{' '}
                    <span className="text-white">*</span>{' '}
                    <span className="text-[#ffa657]">rate</span>
                    <span className="text-white">;</span>
                  </div>
                  <div className="text-white">{'}'}</div>
                </div>

                <div className="mt-4 flex items-center gap-2 text-green-400 text-sm">
                  <Check className="w-4 h-4" />
                  <span>Paste → Animate → Export</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h3 className="text-3xl font-bold text-white mb-6 font-['Roboto'] flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#6366f1] to-[#22d3ee] rounded-lg flex items-center justify-center">
                <Code className="w-5 h-5 text-white" />
              </div>
              Work Backwards, Not Forwards
            </h3>

            <div className="space-y-6 text-[#94a3b8]">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#6366f1]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-[#6366f1] font-bold text-sm">1</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">
                    Build First, Explain Later
                  </h4>
                  <p>
                    Create your project at your own pace. Debug, refactor, and
                    perfect your code without any pressure.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#6366f1]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-[#6366f1] font-bold text-sm">2</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">
                    Paste Your Finished Code
                  </h4>
                  <p>
                    Copy your polished code into Synapse. No typos, no mistakes,
                    no "ums" - just clean, working code.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#6366f1]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-[#6366f1] font-bold text-sm">3</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">
                    Record Perfect Narration
                  </h4>
                  <p>
                    Record your voice explanation separately. Pause, think,
                    re-record sections until it's perfect.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-[#6366f1]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-[#6366f1] font-bold text-sm">4</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">
                    Synapse Does the Magic
                  </h4>
                  <p>
                    We generate smooth typing animations, perfect syntax
                    highlighting, and sync everything together.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ProblemSolutionSection: React.FC = () => {
  return (
    <section className="py-20 border-y border-[#334155] bg-[#1e293b]/30">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl pb-1 md:text-5xl font-bold mb-6 font-['Roboto'] bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
            Animating text is hard
          </h2>
          <p className="text-xl text-[#94a3b8] max-w-3xl mx-auto leading-relaxed">
            Animating code shouldn't require keyframing every character.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <div className="bg-[#0d1117] rounded-lg border border-[#334155] p-6 font-mono text-sm shadow-xl relative overflow-hidden">
              <div className="space-y-2 opacity-75">
                <p className="text-[#8b949e]">
                  // Attempting to animate text reveal manually
                </p>
                <div className="pl-4 border-l-2 border-red-500/30">
                  <p>Keyframe 0s: opacity 0</p>
                  <p>Keyframe 0.1s: type "H"</p>
                  <p>Keyframe 0.2s: type "e"</p>
                  <p>Keyframe 0.3s: type "l"</p>
                  <p>Keyframe 0.4s: type "l"</p>
                  <p>Keyframe 0.5s: type "o"</p>
                  <p className="text-red-400">... 2 hours later ...</p>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <h3 className="text-xl font-bold text-white mb-2 font-['Roboto'] flex items-center gap-2">
              <span className="text-red-400">✕</span>The "Manual" Way
            </h3>
            <p className="text-[#94a3b8] mb-4">
              Traditional video editors treat text like pixels. They don't
              understand syntax, indentation, or the logic of typing. Trying to
              create a smooth coding tutorial involves thousands of manual
              keyframes.
            </p>
          </div>
        </div>

        <div className="flex justify-center my-12">
          <ChevronDown className="text-4xl text-[#94a3b8] rotate-0" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-xl font-bold text-white mb-2 font-['Roboto'] flex items-center gap-2">
              <span className="text-green-400">✓</span>The Synapse Way
            </h3>
            <p className="text-[#94a3b8] mb-4">
              Synapse treats code as data. We built a custom renderer that
              understands abstract syntax trees (ASTs). You paste code, and we
              generate the perfect typing animation with syntax highlighting
              automatically.
            </p>
          </div>
          <PrettyCard>
            <div>
              <div className="bg-[#0d1117] rounded-lg border border-[#6366f1]/50 p-6 font-mono text-sm shadow-xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-[#6366f1]/5 group-hover:bg-[#6366f1]/10 transition-colors"></div>
                <div className="space-y-1 relative z-10">
                  <p className="text-[#8b949e]">
                    // Synapse handles the heavy lifting
                  </p>
                  <div>
                    <span className="text-[#ff7b72]">const</span>{' '}
                    <span className="text-[#d2a8ff]">animation</span> ={' '}
                    <span className="text-[#ff7b72]">new</span>{' '}
                    <span className="text-[#d2a8ff]">CodeReveal</span>
                    {'({'}
                  </div>
                  <div className="pl-4">
                    content:{' '}
                    <span className="text-[#a5d6ff]">"Hello World"</span>,
                  </div>
                  <div className="pl-4">
                    speed: <span className="text-[#a5d6ff]">"human-like"</span>,
                  </div>
                  <div className="pl-4">
                    highlight: <span className="text-[#ff7b72]">true</span>
                  </div>
                  <div>{'});'}</div>
                  <div className="mt-4 text-green-400 flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    <span>Paste → Animate → Export</span>
                  </div>
                </div>
              </div>
            </div>
          </PrettyCard>
        </div>
      </div>
    </section>
  );
};

const PricingSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#0f172a] relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6 font-['Roboto']">
            Pay What You Want
          </h2>
          <p className="text-lg text-[#94a3b8] mb-12">
            We believe tools for creators should be accessible. Synapse Studio
            is supported by the community.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-[#1e293b] border border-[#334155] rounded-2xl p-8 sm:p-12 shadow-2xl relative"
        >
          {/* Price badge */}
          <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#22d3ee] rounded-full flex items-center justify-center text-black font-bold text-xl shadow-lg transform -rotate-12 z-20">
            $0+
          </div>

          <p className="text-[#94a3b8] text-base mb-8">
            Full access to all features. No watermarks.
          </p>

          {/* Features */}
          <div className="space-y-4 mb-8 text-left max-w-sm mx-auto">
            <div className="flex items-center gap-3 text-sm text-white">
              <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span>Export in any aspect ration or resolution</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-white">
              <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span>All Syntax Highlighting Themes</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-white">
              <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span>Commercial Usage Allowed</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-white">
              <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span>Works Completely Offline</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-white">
              <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
              <span>No Watermarks Ever</span>
            </div>
          </div>

          {/* CTA */}
          <Button
            onClick={() =>
              window.open('https://ko-fi.com/glowstringman', '_blank')
            }
            className="w-full bg-white text-[#0f172a] font-bold py-4 rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            Download Now
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

const FAQSection: React.FC = () => {
  const faqs = [
    {
      question: 'Is this a video editor or a code editor?',
      answer:
        'It is a video editor that is tailored specifically for making videos with code.',
    },
    {
      question: 'Does it support Python/JS/Rust/Godot?',
      answer:
        'Probably! We use Prism for parsing, so we support syntax highlighting for over 50 languages out of the box.',
    },
    {
      question: 'Can I import my own assets?',
      answer:
        'Absolutely. You can drag and drop images, videos, and audio files into your project folder and reference them in your code.',
    },
    {
      question: 'What video formats can I export?',
      answer:
        'Export to MP4, WebM, MOV, and even transparent videos for overlays. Choose from 720p, 1080p, or 4K resolution. You can also export as GIFs for quick sharing.',
    },
    {
      question: 'Does it work offline?',
      answer:
        'Absolutely! Synapse is an electron app that works completely offline once loaded. Your projects are stored locally on your device, so you have full control and privacy.',
    },
    {
      question: 'I need help or have a feature request. What should I do?',
      answer:
        "I'd love to hear from you! Use the contact form below to reach out. We typically respond within 24 hours. Feature requests and feedback help shape the future of Synapse.",
    },
  ];

  return (
    <section className="py-20 border-t border-[#334155] bg-[#0f172a]">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-bold font-['Roboto'] mb-10 text-center">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="border border-[#334155] rounded-lg bg-[#1e293b] overflow-hidden"
            >
              <details className="group">
                <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-4 hover:bg-[#0f172a]/50 transition-colors">
                  <span className="font-['Roboto']">{faq.question}</span>
                  <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180 text-[#94a3b8]" />
                </summary>
                <div className="text-white p-4 pt-2 text-sm leading-relaxed border-t border-[#334155]/50 bg-black/20">
                  {faq.answer}
                </div>
              </details>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection: React.FC = () => {
  const handleEmailClick = () => {
    // Obfuscated email to prevent scraping
    const user = 'glowstringman';
    const domain = 'gmail.com';
    window.location.href = `mailto:${user}@${domain}`;
  };

  const handleDiscordClick = () => {
    // Obfuscated Discord invite to prevent scraping
    const invite = 'McdwRk2a5c';
    window.open(
      `https://discord.gg/${invite}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="contact"
      className="py-24 bg-[#0f172a] border-t border-[#334155]"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 font-['Roboto']">
            Get in touch
          </h2>
          <p className="text-xl text-[#94a3b8] mb-12">
            Questions? Feedback? Join our community or reach out directly.
          </p>

          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Email Card */}
            <button
              onClick={handleEmailClick}
              className="group p-8 rounded-xl bg-[#1e293b] border border-[#334155] hover:border-[#6366f1] transition-all shadow-lg hover:shadow-xl cursor-pointer"
            >
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#6366f1]/10 flex items-center justify-center group-hover:bg-[#6366f1]/20 transition-colors">
                  <Mail className="w-8 h-8 text-[#6366f1]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 font-['Roboto']">
                    Email Us
                  </h3>
                  <p className="text-[#94a3b8] text-sm mb-3">
                    Direct support and inquiries
                  </p>
                  <p className="text-white font-mono text-sm group-hover:underline">
                    Click to email
                  </p>
                </div>
              </div>
            </button>

            {/* Discord Card */}
            <button
              onClick={handleDiscordClick}
              className="group p-8 rounded-xl bg-[#1e293b] border border-[#334155] hover:border-[#5865F2] transition-all shadow-lg hover:shadow-xl cursor-pointer"
            >
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#5865F2]/10 flex items-center justify-center group-hover:bg-[#5865F2]/20 transition-colors">
                  <svg
                    className="w-8 h-8 text-[#5865F2]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 font-['Roboto']">
                    Join Discord
                  </h3>
                  <p className="text-[#94a3b8] text-sm mb-3">
                    Chat with the community
                  </p>
                  <p className="text-white font-mono text-sm group-hover:underline">
                    Click to join
                  </p>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Navigation: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f172a]/80 backdrop-blur-md border-b border-[#334155]">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img
              src={'/branding/logo.svg'}
              alt="Synapse Studio"
              className="h-8 w-auto"
            />
            <span className="text-xl font-bold tracking-tight font-mono text-white">
              Synapse Studio
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#features"
              className="text-sm font-medium text-[#94a3b8] hover:text-[#6366f1] transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-sm font-medium text-[#94a3b8] hover:text-[#6366f1] transition-colors"
            >
              Pricing
            </a>
            <a
              href="#faq"
              className="text-sm font-medium text-[#94a3b8] hover:text-[#6366f1] transition-colors"
            >
              FAQ
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-[#94a3b8] hover:text-[#6366f1] transition-colors"
            >
              Support
            </a>
          </div>

          <Button
            onClick={() => navigate('/downloads')}
            className="bg-[#6366f1] hover:bg-[#4f46e5] text-white font-bold border border-[#4f46e5]"
          >
            Download Now
          </Button>
        </div>
      </div>
    </nav>
  );
};

const SynapseStudioLanding: React.FC = () => {
  return (
    <div className="min-h-screen font-['Roboto']">
      <Navigation />
      <CodeHeroSection />
      <div id="features">
        <ProblemSolutionSection />
        <DeveloperTutorialProblemSection />
      </div>
      <div id="pricing">
        <PricingSection />
      </div>
      <div id="faq">
        <FAQSection />
      </div>
      <ContactSection />
    </div>
  );
};

export default SynapseStudioLanding;
