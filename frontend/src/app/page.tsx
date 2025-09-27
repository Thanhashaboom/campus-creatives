'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from './context/AuthContext';
import { PenTool, Camera, BookOpen, Users, ArrowRight, Palette, Sparkles, Star } from 'lucide-react';

export default function Home() {
  const { user, loading } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-600 to-red-500 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mx-auto"></div>
          <p className="mt-4 text-white text-lg">Loading creative space...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-600 to-red-500 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-40 left-1/4 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-500"></div>
      </div>

      {/* Navigation */}
      <nav className="relative bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 p-2 rounded-2xl">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent">
                Campus Creatives
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              {user ? (
                <Link 
                  href="/dashboard" 
                  className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-2xl font-semibold backdrop-blur-md border border-white/30 hover:scale-105 transition-all duration-300 flex items-center space-x-2"
                >
                  <span>Go to Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <>
                  <Link 
                    href="/login" 
                    className="text-white/90 hover:text-white font-medium text-lg transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link 
                    href="/login" 
                    className="bg-white text-purple-600 px-8 py-3 rounded-2xl font-bold hover:bg-yellow-200 hover:scale-105 transition-all duration-300 shadow-2xl"
                  >
                    Start Creating
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="mb-8">
          <span className="bg-white/20 text-white px-6 py-2 rounded-full text-sm font-medium backdrop-blur-md border border-white/30">
            🎨 Where Creativity Meets Community
          </span>
        </div>

        <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Unleash Your
          <span className="block bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
            Creative Genius
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-4xl mx-auto leading-relaxed">
          A vibrant digital canvas where students share stories, art, and photography. 
          Express yourself, discover talent, and build your creative legacy.
        </p>
        
        {!user && (
          <div className="space-x-6 mb-16">
            <Link 
              href="/login" 
              className="bg-white text-purple-600 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-yellow-200 hover:scale-105 transition-all duration-300 shadow-2xl inline-flex items-center space-x-2"
            >
              <Sparkles className="h-5 w-5" />
              <span>Join Creative Community</span>
            </Link>
            <Link 
              href="/login" 
              className="border-2 border-white text-white px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-white/10 backdrop-blur-md transition-all duration-300 inline-flex items-center space-x-2"
            >
              <Star className="h-5 w-5" />
              <span>Explore Gallery</span>
            </Link>
          </div>
        )}

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 text-center border border-white/20 hover:bg-white/20 transition-all duration-500 hover:scale-105 group">
            <div className="bg-gradient-to-br from-blue-400 to-purple-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <PenTool className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Share Writings</h3>
            <p className="text-white/80 leading-relaxed">Publish your stories, poems, articles, and creative writing pieces</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 text-center border border-white/20 hover:bg-white/20 transition-all duration-500 hover:scale-105 group">
            <div className="bg-gradient-to-br from-green-400 to-blue-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Palette className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Showcase Art</h3>
            <p className="text-white/80 leading-relaxed">Display drawings, paintings, digital art, and creative projects</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 text-center border border-white/20 hover:bg-white/20 transition-all duration-500 hover:scale-105 group">
            <div className="bg-gradient-to-br from-pink-400 to-red-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
              <Users className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Connect & Engage</h3>
            <p className="text-white/80 leading-relaxed">Like, comment, and support fellow creators in our community</p>
          </div>
        </div>

        {/* Stats Section */}
        {user && (
          <div className="mt-20">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-12 border border-white/20 text-center">
              <h2 className="text-4xl font-bold text-white mb-4">Ready to Create Magic?</h2>
              <p className="text-white/80 text-xl mb-8">Your creative journey starts here. Share your first masterpiece!</p>
              <Link 
                href="/dashboard" 
                className="bg-gradient-to-r from-yellow-400 to-pink-500 text-white px-12 py-4 rounded-2xl font-bold text-lg hover:from-yellow-500 hover:to-pink-600 hover:scale-105 transition-all duration-300 inline-flex items-center space-x-3 shadow-2xl"
              >
                <PenTool className="h-6 w-6" />
                <span>Launch Creative Dashboard</span>
                <Sparkles className="h-5 w-5" />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-10 left-10 animate-bounce">
        <div className="w-6 h-6 bg-yellow-300 rounded-full"></div>
      </div>
      <div className="absolute top-20 right-20 animate-bounce delay-300">
        <div className="w-4 h-4 bg-cyan-300 rounded-full"></div>
      </div>
      <div className="absolute top-1/2 left-1/3 animate-pulse">
        <div className="w-3 h-3 bg-pink-300 rounded-full"></div>
      </div>
    </div>
  );
}
