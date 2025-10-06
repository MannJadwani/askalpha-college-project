import React from "react";
import Navbar from "../components/Navbar";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[url('/bg_img.png')] bg-cover bg-center">
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/20"></div>

        {/* Floating Background Elements */}
        <div className="absolute top-20 left-10 w-16 h-16 bg-indigo-100 rounded-full opacity-20 animate-bounce" style={{animationDelay: '0s'}}></div>
        <div className="absolute top-40 right-20 w-12 h-12 bg-purple-100 rounded-full opacity-30 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-40 left-20 w-20 h-20 bg-pink-100 rounded-full opacity-15 animate-bounce" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 right-10 w-14 h-14 bg-blue-100 rounded-full opacity-25 animate-pulse" style={{animationDelay: '0.5s'}}></div>

        {/* Floating Icons */}
        <div className="absolute top-32 left-1/4 text-indigo-300 opacity-30 animate-bounce">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
        <div className="absolute top-60 right-1/3 text-purple-300 opacity-20 animate-pulse" style={{animationDelay: '1s'}}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <div className="absolute bottom-60 left-1/3 text-pink-300 opacity-25 animate-bounce" style={{animationDelay: '2s'}}>
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
          </svg>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <img
            src={assets.logo}
            alt="AskAlpha Logo"
            className="w-64 h-16 mx-auto mb-8 drop-shadow-lg"
          />
          <h1 className="text-5xl sm:text-7xl font-bold mb-6 text-gray-800">
            Smart Stock Analysis
          </h1>
          <p className="text-xl sm:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Unlock powerful insights with AI-driven stock analysis. Make informed investment decisions with comprehensive reports and verified sources.
          </p>

          {/* Key Highlights */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-gray-800 font-medium">Lightning Fast</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-gray-800 font-medium">99.9% Accurate</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur px-4 py-2 rounded-full">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="text-gray-800 font-medium">Secure & Private</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/login')}
              className="bg-indigo-600 text-white rounded-full px-10 py-4 text-lg hover:bg-indigo-700 transition-all shadow-lg hover:scale-105 transform duration-300"
            >
              Get Started Free
            </button>
            <button
              onClick={() => navigate('/askalpha')}
              className="border-2 border-indigo-600 text-indigo-600 rounded-full px-10 py-4 text-lg hover:bg-indigo-50 transition-all hover:scale-105 transform duration-300"
            >
              Try Demo
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="min-h-screen flex items-center px-4 bg-white/30">
        <div className="max-w-6xl mx-auto text-center w-full">
          <h2 className="text-4xl sm:text-5xl font-semibold mb-16 text-gray-800">
            Why Choose AskAlpha?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white/90 backdrop-blur p-8 rounded-2xl shadow-xl">
              <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4">AI-Powered Analysis</h3>
              <p className="text-gray-600 text-lg">
                Leverage advanced Gemini AI for accurate and insightful stock analysis in seconds.
              </p>
            </div>
            <div className="bg-white/90 backdrop-blur p-8 rounded-2xl shadow-xl">
              <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Data-Driven Insights</h3>
              <p className="text-gray-600 text-lg">
                Get comprehensive reports with charts, trends, and key metrics for better decision making.
              </p>
            </div>
            <div className="bg-white/90 backdrop-blur p-8 rounded-2xl shadow-xl">
              <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 21h7a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v11m0 5l4.879-4.879m0 0a3 3 0 104.243 4.242m4.242-4.242L21 21" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold mb-4">Verified Sources</h3>
              <p className="text-gray-600 text-lg">
                Access analysis backed by reliable financial sources and real-time market data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="min-h-screen flex items-center px-4 bg-gradient-to-r from-indigo-50 to-purple-50">
        <div className="max-w-6xl mx-auto text-center w-full">
          <h2 className="text-4xl sm:text-5xl font-semibold mb-16 text-gray-800">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-indigo-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mb-6 shadow-lg">
                1
              </div>
              <h3 className="text-2xl font-semibold mb-4">Enter Stock Symbol</h3>
              <p className="text-gray-600 text-lg">
                Simply input a stock ticker (e.g., AAPL) or company name to begin analysis.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-indigo-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mb-6 shadow-lg">
                2
              </div>
              <h3 className="text-2xl font-semibold mb-4">AI Analysis</h3>
              <p className="text-gray-600 text-lg">
                Our AI processes market data, news, and financial metrics to generate insights.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-indigo-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mb-6 shadow-lg">
                3
              </div>
              <h3 className="text-2xl font-semibold mb-4">Get Your Report</h3>
              <p className="text-gray-600 text-lg">
                Receive a detailed analysis with recommendations and source links instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="min-h-screen flex items-center px-4 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-6xl mx-auto text-center w-full">
          <h2 className="text-4xl sm:text-5xl font-semibold mb-16 text-white">
            AskAlpha in Numbers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-white/10 backdrop-blur p-8 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300">
              <div className="text-5xl font-bold text-white mb-2">10K+</div>
              <p className="text-indigo-100">Stocks Analyzed</p>
            </div>
            <div className="bg-white/10 backdrop-blur p-8 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300">
              <div className="text-5xl font-bold text-white mb-2">50K+</div>
              <p className="text-indigo-100">Active Users</p>
            </div>
            <div className="bg-white/10 backdrop-blur p-8 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300">
              <div className="text-5xl font-bold text-white mb-2">99.9%</div>
              <p className="text-indigo-100">Accuracy Rate</p>
            </div>
            <div className="bg-white/10 backdrop-blur p-8 rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300">
              <div className="text-5xl font-bold text-white mb-2">24/7</div>
              <p className="text-indigo-100">AI Availability</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="min-h-screen flex items-center px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl sm:text-5xl font-semibold mb-16 text-center text-gray-800">
            What Our Users Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-indigo-600 font-bold">JD</span>
                </div>
                <div>
                  <h4 className="font-semibold">John Doe</h4>
                  <p className="text-gray-500">Day Trader</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "AskAlpha has revolutionized my trading strategy. The AI insights are spot-on and save me hours of research."
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-indigo-600 font-bold">SM</span>
                </div>
                <div>
                  <h4 className="font-semibold">Sarah Miller</h4>
                  <p className="text-gray-500">Investment Advisor</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "The verified sources and comprehensive reports give me confidence in my recommendations to clients."
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                  <span className="text-indigo-600 font-bold">MR</span>
                </div>
                <div>
                  <h4 className="font-semibold">Mike Rodriguez</h4>
                  <p className="text-gray-500">Portfolio Manager</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "AskAlpha's speed and accuracy have improved my portfolio performance significantly."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="min-h-screen flex items-center px-4 bg-white">
        <div className="max-w-6xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl font-semibold mb-8 text-gray-800">
                About AskAlpha
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                AskAlpha is an AI-powered stock analysis platform that leverages cutting-edge machine learning and natural language processing to provide investors with comprehensive, data-driven insights.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our advanced algorithms analyze market trends, financial data, news, and social sentiment to deliver accurate predictions and recommendations.
              </p>
              <p className="text-lg text-gray-600">
                Whether you're a seasoned trader or just starting your investment journey, AskAlpha empowers you to make informed decisions with confidence.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="w-96 h-96 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center shadow-lg">
                <svg className="w-48 h-48 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="min-h-screen flex items-center px-4 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
        <div className="max-w-4xl mx-auto text-center w-full">
          <h2 className="text-4xl sm:text-5xl font-semibold mb-6 text-white">
            Ready to Make Smarter Investments?
          </h2>
          <p className="text-xl text-indigo-100 mb-12">
            Join thousands of investors using AskAlpha for data-driven stock analysis.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button
              onClick={() => navigate('/login')}
              className="bg-white text-indigo-600 rounded-full px-12 py-4 text-xl hover:bg-gray-100 transition-all shadow-lg hover:scale-105 transform duration-300"
            >
              Start Analyzing Now
            </button>
            <div className="text-indigo-200">
              <p className="text-sm">Free trial • No credit card required</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <img src="/logo.svg" alt="AskAlpha" className="w-32 h-8 mb-4" />
              <p className="text-gray-400">
                AI-powered stock analysis for smarter investments.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 AskAlpha. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
