'use client';

import { useState, useEffect } from 'react';
import { BookOpen, Plus, Edit2, Trash2, Eye, EyeOff, Search, Calendar, User, Clock } from 'lucide-react';
import { useNotification } from '@/contexts/NotificationContext';
import { getBlogPosts, saveBlogPosts } from '@/lib/blogData';

export default function BlogsPage() {
  const { toast, confirm } = useNotification();

  const [blogPosts, setBlogPosts] = useState([
    {
      id: 1,
      title: 'How AI is Transforming Hotel Room Service',
      excerpt: 'Discover how artificial intelligence is revolutionizing the guest experience and increasing revenue for hotels worldwide.',
      content: 'Full blog content here...',
      author: 'Sarah Mitchell',
      date: '2026-01-20',
      readTime: '5 min read',
      category: 'Technology',
      image: '/blog/ai-hotel.jpg',
      slug: 'ai-transforming-hotel-room-service',
      published: true,
    },
    {
      id: 2,
      title: '10 Ways to Reduce Room Service Order Errors',
      excerpt: 'Learn practical strategies to minimize mistakes and improve guest satisfaction with your room service operations.',
      content: 'Full blog content here...',
      author: 'James Chen',
      date: '2026-01-15',
      readTime: '7 min read',
      category: 'Best Practices',
      image: '/blog/reduce-errors.jpg',
      slug: 'reduce-room-service-errors',
      published: true,
    },
    {
      id: 3,
      title: 'The ROI of Voice AI for Hotels',
      excerpt: 'A comprehensive analysis of how voice AI technology delivers measurable returns for hotel properties.',
      content: 'Full blog content here...',
      author: 'Emma Thompson',
      date: '2026-01-10',
      readTime: '6 min read',
      category: 'Business',
      image: '/blog/roi-voice-ai.jpg',
      slug: 'roi-voice-ai-hotels',
      published: true,
    },
    {
      id: 4,
      title: 'Guest Experience Trends in 2026',
      excerpt: 'Stay ahead of the curve with the latest trends shaping guest expectations in luxury hospitality.',
      content: 'Full blog content here...',
      author: 'Michael Rodriguez',
      date: '2026-01-05',
      readTime: '8 min read',
      category: 'Industry Trends',
      image: '/blog/guest-trends.jpg',
      slug: 'guest-experience-trends-2026',
      published: true,
    },
    {
      id: 5,
      title: 'Implementing AI: A Step-by-Step Guide',
      excerpt: 'Everything you need to know about implementing AI technology in your hotel operations.',
      content: 'Full blog content here...',
      author: 'Sarah Mitchell',
      date: '2025-12-28',
      readTime: '10 min read',
      category: 'Implementation',
      image: '/blog/implementation-guide.jpg',
      slug: 'implementing-ai-guide',
      published: true,
    },
    {
      id: 6,
      title: 'Success Story: How The Dorchester Increased Revenue by 35%',
      excerpt: 'Learn how one of London\'s most prestigious hotels leveraged AI to dramatically improve their room service operations.',
      content: 'Full blog content here...',
      author: 'James Chen',
      date: '2025-12-20',
      readTime: '6 min read',
      category: 'Case Studies',
      image: '/blog/dorchester-success.jpg',
      slug: 'dorchester-success-story',
      published: true,
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [newPost, setNewPost] = useState({
    title: '',
    excerpt: '',
    content: '',
    author: '',
    category: 'Technology',
    readTime: '',
    slug: '',
    image: '',
    published: true,
  });

  // Load blog posts from localStorage on mount
  useEffect(() => {
    const posts = getBlogPosts();
    setBlogPosts(posts);
  }, []);

  // Save blog posts to localStorage whenever they change
  useEffect(() => {
    if (blogPosts.length > 0) {
      saveBlogPosts(blogPosts);
    }
  }, [blogPosts]);

  const categories = ['All', 'Technology', 'Best Practices', 'Business', 'Industry Trends', 'Implementation', 'Case Studies'];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || post.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddPost = () => {
    if (!newPost.title.trim() || !newPost.excerpt.trim() || !newPost.author.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    const post = {
      id: Math.max(...blogPosts.map((p) => p.id), 0) + 1,
      ...newPost,
      date: new Date().toISOString().split('T')[0],
      slug: newPost.slug || newPost.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    };

    setBlogPosts([post, ...blogPosts]);
    setShowAddModal(false);
    setNewPost({
      title: '',
      excerpt: '',
      content: '',
      author: '',
      category: 'Technology',
      readTime: '',
      slug: '',
      image: '',
      published: true,
    });
    toast.success(`Blog post "${post.title}" has been created`);
  };

  const handleEditPost = (post) => {
    setEditingPost({ ...post });
    setShowEditModal(true);
  };

  const handleUpdatePost = () => {
    if (!editingPost.title.trim() || !editingPost.excerpt.trim() || !editingPost.author.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    setBlogPosts(blogPosts.map((p) => (p.id === editingPost.id ? editingPost : p)));
    setShowEditModal(false);
    setEditingPost(null);
    toast.success('Blog post updated successfully');
  };

  const handleDeletePost = async (post) => {
    const confirmed = await confirm({
      title: 'Delete Blog Post',
      message: `Are you sure you want to delete "${post.title}"? This action cannot be undone.`,
      variant: 'danger',
    });

    if (confirmed) {
      setBlogPosts(blogPosts.filter((p) => p.id !== post.id));
      toast.success(`Blog post "${post.title}" has been deleted`);
    }
  };

  const handleTogglePublish = async (post) => {
    const action = post.published ? 'unpublish' : 'publish';
    const confirmed = await confirm({
      title: `${action.charAt(0).toUpperCase() + action.slice(1)} Blog Post`,
      message: `Are you sure you want to ${action} "${post.title}"?`,
      variant: 'primary',
    });

    if (confirmed) {
      setBlogPosts(blogPosts.map((p) => (p.id === post.id ? { ...p, published: !p.published } : p)));
      toast.success(`Blog post ${action}ed successfully`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Blog Management</h1>
          <p className="text-gray-600 mt-1">Manage blog posts and content</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-copper text-white px-6 py-3 rounded-sm hover:bg-copper-hover transition-colors shadow-md"
        >
          <Plus className="w-5 h-5" />
          New Post
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-sm shadow-md border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Posts</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{blogPosts.length}</p>
            </div>
            <BookOpen className="w-12 h-12 text-copper opacity-20" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-sm shadow-md border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Published</p>
              <p className="text-3xl font-bold text-green-600 mt-1">
                {blogPosts.filter((p) => p.published).length}
              </p>
            </div>
            <Eye className="w-12 h-12 text-green-500 opacity-20" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-sm shadow-md border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Drafts</p>
              <p className="text-3xl font-bold text-yellow-600 mt-1">
                {blogPosts.filter((p) => !p.published).length}
              </p>
            </div>
            <EyeOff className="w-12 h-12 text-yellow-500 opacity-20" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-sm shadow-md border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Categories</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{categories.length - 1}</p>
            </div>
            <BookOpen className="w-12 h-12 text-copper opacity-20" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-sm shadow-md border border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
              />
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilterCategory(category)}
                className={`px-4 py-2 rounded-sm text-sm font-medium transition-colors ${
                  filterCategory === category
                    ? 'bg-copper text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Blog Posts Table */}
      <div className="bg-white rounded-sm shadow-md border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Status</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Title</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Category</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Author</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Date</th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-gray-700">Read Time</th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredPosts.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-12 text-gray-500">
                    No blog posts found
                  </td>
                </tr>
              ) : (
                filteredPosts.map((post) => (
                  <tr key={post.id} className="hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          post.published
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {post.published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="max-w-md">
                        <p className="font-medium text-gray-900">{post.title}</p>
                        <p className="text-sm text-gray-500 line-clamp-1">{post.excerpt}</p>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                        {post.category}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <User className="w-4 h-4 text-gray-400" />
                        {post.author}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {new Date(post.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Clock className="w-4 h-4 text-gray-400" />
                        {post.readTime}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleTogglePublish(post)}
                          className={`p-2 rounded hover:bg-gray-100 transition-colors ${
                            post.published ? 'text-yellow-600' : 'text-green-600'
                          }`}
                          title={post.published ? 'Unpublish' : 'Publish'}
                        >
                          {post.published ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                        <button
                          onClick={() => handleEditPost(post)}
                          className="p-2 text-blue-600 rounded hover:bg-blue-50 transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDeletePost(post)}
                          className="p-2 text-red-600 rounded hover:bg-red-50 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Post Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-sm shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Create New Blog Post</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                <input
                  type="text"
                  value={newPost.title}
                  onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                  placeholder="Enter blog post title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Excerpt *</label>
                <textarea
                  value={newPost.excerpt}
                  onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                  placeholder="Brief description of the blog post"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                <textarea
                  value={newPost.content}
                  onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                  rows={8}
                  className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                  placeholder="Full blog post content"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Author *</label>
                  <input
                    type="text"
                    value={newPost.author}
                    onChange={(e) => setNewPost({ ...newPost, author: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                    placeholder="Author name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                  <select
                    value={newPost.category}
                    onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                  >
                    {categories.filter((c) => c !== 'All').map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Read Time</label>
                  <input
                    type="text"
                    value={newPost.readTime}
                    onChange={(e) => setNewPost({ ...newPost, readTime: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                    placeholder="e.g., 5 min read"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Slug</label>
                  <input
                    type="text"
                    value={newPost.slug}
                    onChange={(e) => setNewPost({ ...newPost, slug: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                    placeholder="url-friendly-slug"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                <input
                  type="text"
                  value={newPost.image}
                  onChange={(e) => setNewPost({ ...newPost, image: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                  placeholder="/blog/image.jpg"
                />
              </div>
              <div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={newPost.published}
                    onChange={(e) => setNewPost({ ...newPost, published: e.target.checked })}
                    className="form-checkbox text-copper"
                  />
                  <span className="text-sm text-gray-700">Publish immediately</span>
                </label>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-6 py-2 border border-gray-300 rounded-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddPost}
                className="px-6 py-2 bg-copper text-white rounded-sm hover:bg-copper-hover transition-colors"
              >
                Create Post
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Post Modal */}
      {showEditModal && editingPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-sm shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Edit Blog Post</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                <input
                  type="text"
                  value={editingPost.title}
                  onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Excerpt *</label>
                <textarea
                  value={editingPost.excerpt}
                  onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                <textarea
                  value={editingPost.content}
                  onChange={(e) => setEditingPost({ ...editingPost, content: e.target.value })}
                  rows={8}
                  className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Author *</label>
                  <input
                    type="text"
                    value={editingPost.author}
                    onChange={(e) => setEditingPost({ ...editingPost, author: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                  <select
                    value={editingPost.category}
                    onChange={(e) => setEditingPost({ ...editingPost, category: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                  >
                    {categories.filter((c) => c !== 'All').map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Read Time</label>
                  <input
                    type="text"
                    value={editingPost.readTime}
                    onChange={(e) => setEditingPost({ ...editingPost, readTime: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Slug</label>
                  <input
                    type="text"
                    value={editingPost.slug}
                    onChange={(e) => setEditingPost({ ...editingPost, slug: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                <input
                  type="text"
                  value={editingPost.image}
                  onChange={(e) => setEditingPost({ ...editingPost, image: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:border-copper"
                />
              </div>
              <div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editingPost.published}
                    onChange={(e) => setEditingPost({ ...editingPost, published: e.target.checked })}
                    className="form-checkbox text-copper"
                  />
                  <span className="text-sm text-gray-700">Published</span>
                </label>
              </div>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingPost(null);
                }}
                className="px-6 py-2 border border-gray-300 rounded-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdatePost}
                className="px-6 py-2 bg-copper text-white rounded-sm hover:bg-copper-hover transition-colors"
              >
                Update Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
