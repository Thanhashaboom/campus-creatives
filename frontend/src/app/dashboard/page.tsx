'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { postService } from '../services/api';
import { Post } from '../types';
import { Plus, PenTool, Camera, BookOpen, LogOut, User, Heart, MessageCircle, Calendar, Image as ImageIcon, Sparkles } from 'lucide-react';

export default function Dashboard() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    category: 'writing',
    image: null as File | null
  });
  const [creating, setCreating] = useState(false);
  const [postsLoading, setPostsLoading] = useState(true);

  // Redirect if not logged in
  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  // Fetch posts
  useEffect(() => {
    if (user) {
      fetchPosts();
    }
  }, [user]);

  const fetchPosts = async () => {
    try {
      setPostsLoading(true);
      const response = await postService.getPosts();
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setPostsLoading(false);
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    
    try {
      const formData = new FormData();
      formData.append('title', newPost.title);
      formData.append('content', newPost.content);
      formData.append('category', newPost.category);
      if (newPost.image) {
        formData.append('image', newPost.image);
      }

      await postService.createPost(formData);
      setNewPost({ title: '', content: '', category: 'writing', image: null });
      setShowCreateForm(false);
      fetchPosts(); // Refresh posts
    } catch (error) {
      console.error('Error creating post:', error);
    } finally {
      setCreating(false);
    }
  };

  const handleLike = async (postId: number) => {
    try {
      await postService.likePost(postId);
      fetchPosts(); // Refresh to update like status
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'writing': return <PenTool className="h-4 w-4" />;
      case 'art': return <Camera className="h-4 w-4" />;
      case 'photography': return <ImageIcon className="h-4 w-4" />;
      default: return <BookOpen className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'writing': return 'bg-blue-100 text-blue-800';
      case 'art': return 'bg-green-100 text-green-800';
      case 'photography': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-600 to-red-500 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent mx-auto"></div>
          <p className="mt-4 text-white">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-600 to-red-500 relative overflow-hidden">
      {/* Animated Background */}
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
              <div className="flex items-center space-x-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-md">
                <User className="h-5 w-5 text-white" />
                <span className="text-white font-medium">{user.username}</span>
              </div>
              <button 
                onClick={logout}
                className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-2xl font-semibold backdrop-blur-md border border-white/30 hover:scale-105 transition-all duration-300 flex items-center space-x-2"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Creative Dashboard</h1>
          <p className="text-white/80">Share your work and explore creations from other students</p>
        </div>

        {/* Create Post Button */}
        {!showCreateForm && (
          <div className="text-center mb-8">
            <button
              onClick={() => setShowCreateForm(true)}
              className="bg-white/20 hover:bg-white/30 text-white px-8 py-4 rounded-2xl font-bold backdrop-blur-md border border-white/30 hover:scale-105 transition-all duration-300 flex items-center space-x-3 mx-auto shadow-2xl"
            >
              <Sparkles className="h-6 w-6" />
              <span>Create New Post</span>
              <Plus className="h-6 w-6" />
            </button>
          </div>
        )}

        {/* Create Post Form */}
        {showCreateForm && (
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 mb-8 border border-white/20">
            <h2 className="text-2xl font-bold text-white mb-6">Create New Post</h2>
            <form onSubmit={handleCreatePost} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">Title</label>
                <input
                  type="text"
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:bg-white/20 focus:border-white/40 focus:outline-none transition-all"
                  placeholder="Enter post title"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">Content</label>
                <textarea
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:bg-white/20 focus:border-white/40 focus:outline-none transition-all"
                  placeholder="Write your post content..."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">Category</label>
                <select
                  value={newPost.category}
                  onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:bg-white/20 focus:border-white/40 focus:outline-none transition-all"
                >
                  <option value="writing">📝 Writing</option>
                  <option value="art">🎨 Art</option>
                  <option value="photography">📷 Photography</option>
                  <option value="other">💡 Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/90 mb-2">Image (Optional)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setNewPost({ ...newPost, image: e.target.files?.[0] || null })}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:bg-white/20 focus:border-white/40 focus:outline-none transition-all"
                />
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={creating}
                  className="flex-1 bg-gradient-to-r from-green-400 to-blue-500 text-white py-3 px-4 rounded-xl font-bold hover:from-green-500 hover:to-blue-600 focus:ring-4 focus:ring-green-200/50 transition-all duration-300 disabled:opacity-50"
                >
                  {creating ? 'Publishing...' : 'Publish Post'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="flex-1 bg-white/10 text-white py-3 px-4 rounded-xl font-bold hover:bg-white/20 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Posts Feed */}
        {postsLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent mx-auto"></div>
            <p className="mt-4 text-white">Loading posts...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <div key={post.id} className="bg-white/10 backdrop-blur-md rounded-3xl overflow-hidden hover:scale-105 transition-all duration-300 border border-white/20">
                {post.image && (
                  <div className="h-48 bg-gray-200 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getCategoryColor(post.category)}`}>
                      {getCategoryIcon(post.category)}
                      <span>{post.category}</span>
                    </span>
                    <div className="flex items-center space-x-1 text-white/60">
                      <Calendar className="h-3 w-3" />
                      <span className="text-xs">{new Date(post.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">{post.title}</h3>
                  <p className="text-white/80 mb-4 line-clamp-3">{post.content}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-white/60" />
                      <span className="text-sm font-medium text-white/80">{post.author.username}</span>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <button 
                        onClick={() => handleLike(post.id)}
                        className={`flex items-center space-x-1 ${
                          post.is_liked ? 'text-red-400' : 'text-white/60'
                        } hover:text-red-400 transition-colors`}
                      >
                        <Heart className={`h-4 w-4 ${post.is_liked ? 'fill-current' : ''}`} />
                        <span className="text-sm">{post.likes_count}</span>
                      </button>
                      <button className="flex items-center space-x-1 text-white/60 hover:text-blue-400 transition-colors">
                        <MessageCircle className="h-4 w-4" />
                        <span className="text-sm">{post.comments_count}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!postsLoading && posts.length === 0 && (
          <div className="text-center py-12">
            <PenTool className="h-16 w-16 text-white/40 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white/60 mb-2">No posts yet</h3>
            <p className="text-white/50">Be the first to share your creativity!</p>
            <button
              onClick={() => setShowCreateForm(true)}
              className="mt-4 bg-white/20 text-white px-6 py-2 rounded-xl hover:bg-white/30 transition-colors"
            >
              Create First Post
            </button>
          </div>
        )}
      </div>
    </div>
  );
}