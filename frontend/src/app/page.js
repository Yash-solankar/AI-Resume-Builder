/* eslint-disable */
"use client";
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { CheckCircle, Wand2, LayoutTemplate, Download, Users, Star, Sparkles, Zap, TrendingUp } from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();
  const { isLoggedIn } = useAuth();

  const handleGetStartedClick = () => {
    if (isLoggedIn) {
      router.push('/templates');
    } else {
      router.push('/signup');
    }
  };

  const features = [
    {
      icon: <Wand2 className="w-6 h-6" />,
      title: 'AI-Powered Suggestions',
      description: 'Get smart, industry-specific suggestions to make your resume stand out.',
    },
    {
      icon: <LayoutTemplate className="w-6 h-6" />,
      title: 'Professional Templates',
      description: 'Choose from a variety of beautifully designed, recruiter-approved templates.',
    },
    {
      icon: <Download className="w-6 h-6" />,
      title: 'Multiple Export Options',
      description: 'Easily download your resume as a PDF or Word document, ready for applications.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'User-Friendly Customization',
      description: 'Effortlessly customize fonts, colors, and layouts to match your personal brand.',
    },
  ];

  const testimonials = [
    {
      quote: "This is a game-changer. I created a professional resume in 15 minutes and landed three interviews the next week!",
      name: 'Sarah J.',
      title: 'Marketing Manager',
    },
    {
      quote: "The AI suggestions helped me phrase my achievements in a much more impactful way. I couldn't have done it this well on my own.",
      name: 'Michael B.',
      title: 'Software Engineer',
    },
    {
      quote: "I always struggled with formatting. The templates made it so easy to look professional. Highly recommended!",
      name: 'Emily R.',
      title: 'Recent Graduate',
    },
  ];

  return (
    <div className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white min-h-screen">
      {/* Hero Section */}
      <main className="relative isolate overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>
        </div>

        <div className="lg:flex lg:items-center lg:justify-between lg:gap-16 px-6 py-32 max-w-7xl mx-auto">
          {/* Left side: Heading */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-400">AI-Powered Resume Builder</span>
            </div>
            
            <h1 className="text-6xl font-extrabold tracking-tight sm:text-7xl leading-tight">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                Create Your Perfect Resume
              </span>
              <br />
              <span className="text-white">in Minutes with AI</span>
            </h1>
            
            <p className="mt-8 text-xl leading-8 text-slate-300">
              Smart suggestions, modern templates, and instant downloads — everything you need to build a winning resume and land your dream job.
            </p>
            
            <div className="mt-12 flex flex-wrap gap-4">
              <button
                onClick={handleGetStartedClick}
                className="group relative rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-lg font-semibold shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
              >
                <span className="flex items-center gap-2">
                  Build Your Resume Now
                  <Zap className="w-5 h-5 group-hover:animate-bounce" />
                </span>
              </button>
              
              <button
                onClick={() => router.push('/templates')}
                className="rounded-xl px-8 py-4 text-lg font-semibold bg-slate-800/50 border border-slate-700 hover:bg-slate-800 hover:border-blue-500/50 transition-all duration-300"
              >
                Explore Templates →
              </button>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex flex-wrap items-center gap-8 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Free templates included</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <span>Export as PDF/Word</span>
              </div>
            </div>
          </div>

          {/* Right side: Feature highlights */}
          <div className="mt-16 grid grid-cols-2 gap-4 lg:mt-0 lg:max-w-md">
            {features.map((f, idx) => (
              <div 
                key={f.title} 
                className="group p-6 rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/50 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 backdrop-blur-sm"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white mb-4 group-hover:scale-110 transition-transform duration-300">
                  {f.icon}
                </div>
                <h3 className="font-bold text-white text-sm mb-2">{f.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section className="py-32 sm:py-40 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-400">Powerful Features</span>
            </div>
            <h2 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
              <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                Build Smarter, Faster & Better
              </span>
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-400">
              Our resume builder combines <span className="text-blue-400 font-semibold">AI-powered intelligence</span> with
              <span className="text-purple-400 font-semibold"> recruiter-approved templates</span> to help you stand out instantly.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="mx-auto mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, idx) => (
              <div
                key={feature.title}
                className="group relative p-8 rounded-3xl bg-gradient-to-b from-slate-800/50 to-slate-900/50 border border-slate-700/50 hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 backdrop-blur-sm"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-32 sm:py-40 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent"></div>
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-400">Simple Process</span>
            </div>
            <h2 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
              <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                Create Your Resume in 3 Easy Steps
              </span>
            </h2>
          </div>
          
          <div className="mt-24 grid grid-cols-1 gap-12 md:grid-cols-3">
            <div className="relative flex flex-col items-center text-center group">
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-2xl group-hover:bg-blue-500/30 transition-all"></div>
                <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-3xl font-bold shadow-xl group-hover:scale-110 transition-transform duration-300">
                  1
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Choose a Template</h3>
                <p className="text-slate-400 leading-relaxed">Select a professionally designed template that fits your style and industry.</p>
              </div>
              {/* Connecting line */}
              <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-blue-500/50 to-transparent"></div>
            </div>
            
            <div className="relative flex flex-col items-center text-center group">
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-purple-500/20 rounded-full blur-2xl group-hover:bg-purple-500/30 transition-all"></div>
                <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white text-3xl font-bold shadow-xl group-hover:scale-110 transition-transform duration-300">
                  2
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Fill in Your Details with AI Help</h3>
                <p className="text-slate-400 leading-relaxed">Our AI assistant will guide you, offering powerful suggestions for every section.</p>
              </div>
              {/* Connecting line */}
              <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-purple-500/50 to-transparent"></div>
            </div>
            
            <div className="relative flex flex-col items-center text-center group">
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-2xl group-hover:bg-indigo-500/30 transition-all"></div>
                <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-indigo-600 to-blue-600 text-white text-3xl font-bold shadow-xl group-hover:scale-110 transition-transform duration-300">
                  3
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white">Download & Apply</h3>
                <p className="text-slate-400 leading-relaxed">Export your finished resume in PDF or Word format and start applying for jobs.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 sm:py-40 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900"></div>
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/3 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-6">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-yellow-400">Testimonials</span>
            </div>
            <h2 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
              <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                Loved by Professionals Worldwide
              </span>
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-400">
              Don&apos;t just take our word for it. Here&apos;s what our users have to say.
            </p>
          </div>
          <div className="mx-auto mt-20 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
            {testimonials.map((testimonial, idx) => (
              <div 
                key={testimonial.name} 
                className="group relative flex flex-col rounded-3xl bg-gradient-to-b from-slate-800/80 to-slate-900/80 p-10 border border-slate-700/50 hover:border-blue-500/50 backdrop-blur-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative">
                  <div className="flex gap-1 text-yellow-400 mb-6">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
                  <blockquote className="text-lg leading-relaxed text-slate-300">
                  <p>“{testimonial.quote}”</p>
                </blockquote>
                  <div className="mt-8 pt-6 border-t border-slate-700/50">
                    <p className="font-bold text-white text-lg">{testimonial.name}</p>
                    <p className="text-sm text-blue-400 mt-1">{testimonial.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / Free Trial Section */}
      <section className="py-32 sm:py-40 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="mx-auto max-w-4xl text-center px-6 lg:px-8 relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span className="text-sm font-medium text-green-400">Get Started Today</span>
          </div>
          
          <h2 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
            <span className="bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Ready to Get Started?
            </span>
          </h2>
          
          <p className="mt-8 text-xl leading-8 text-slate-300">
            Create an account and start building your professional resume for free. No credit card required. Unlock your career potential today.
          </p>
          
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={handleGetStartedClick}
              className="group relative rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-10 py-5 text-lg font-bold shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105"
            >
              <span className="flex items-center gap-2">
                Start Your Free Trial
                <Sparkles className="w-5 h-5 group-hover:animate-spin" />
              </span>
            </button>
            
            <p className="text-sm text-slate-500">
              Join 10,000+ professionals who&apos;ve already built their resume
            </p>
          </div>
          
          {/* Trust badges */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-blue-500/10 mb-4">
                <Zap className="w-8 h-8 text-blue-400" />
              </div>
              <p className="text-sm font-semibold text-white">Lightning Fast</p>
              <p className="text-xs text-slate-500 mt-1">Build in 15 minutes</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 mb-4">
                <CheckCircle className="w-8 h-8 text-green-400" />
              </div>
              <p className="text-sm font-semibold text-white">No Credit Card</p>
              <p className="text-xs text-slate-500 mt-1">100% free to start</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-purple-500/10 mb-4">
                <Star className="w-8 h-8 text-purple-400 fill-current" />
              </div>
              <p className="text-sm font-semibold text-white">Top Rated</p>
              <p className="text-xs text-slate-500 mt-1">4.9/5 from 1000+ reviews</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-slate-950 border-t border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-slate-950"></div>
        
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 relative">
          {/* Footer content */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  AI Resume Builder
                </span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-md">
                Build professional resumes in minutes with AI-powered suggestions and beautiful templates. Join thousands of job seekers landing their dream jobs.
              </p>
            </div>
            
            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold mb-4">Product</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Features</a>
                </li>
                <li>
                  <a href="#" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Templates</a>
                </li>
                <li>
                  <a href="#" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Pricing</a>
                </li>
                <li>
                  <a href="#" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Examples</a>
                </li>
              </ul>
            </div>
            
            {/* Legal */}
            <div>
              <h3 className="text-white font-semibold mb-4">Company</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">About</a>
                </li>
                <li>
                  <a href="#" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Contact</a>
                </li>
                <li>
                  <a href="#" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Terms of Service</a>
                </li>
                <li>
                  <a href="#" className="text-sm text-slate-400 hover:text-blue-400 transition-colors">Privacy Policy</a>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Bottom bar */}
          <div className="pt-8 border-t border-slate-800">
            <p className="text-center text-sm text-slate-500">
              &copy; {new Date().getFullYear()} AI Resume Builder, Inc. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
} 