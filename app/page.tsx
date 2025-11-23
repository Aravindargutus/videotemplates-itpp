'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Search, Play, Edit3, Download, Clock, Star, Filter, Pause, SkipBack, SkipForward } from 'lucide-react';
import Link from 'next/link';

const templates = [
  {
    id: 1,
    title: 'Modern Product Showcase Testing',
    category: 'Social Platform',
    duration: '15s',
    thumbnail: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.8,
    downloads: 1.2,
    tags: ['Instagram', 'Product', 'Modern'],
    isPremium: false,
    elements: [
      {
        id: 'text-1',
        type: 'text',
        content: 'Your Product Name',
        x: 50,
        y: 40,
        width: 300,
        height: 60,
        style: {
          fontSize: 32,
          color: '#ffffff',
          fontWeight: 'bold'
        },
        timeline: { start: 0, end: 15 }
      },
      {
        id: 'text-2',
        type: 'text',
        content: 'Discover the future of innovation',
        x: 50,
        y: 120,
        width: 400,
        height: 30,
        style: {
          fontSize: 18,
          color: '#e2e8f0',
          fontWeight: 'normal'
        },
        timeline: { start: 2, end: 15 }
      },
      {
        id: 'shape-1',
        type: 'shape',
        content: '',
        x: 450,
        y: 80,
        width: 120,
        height: 120,
        style: {
          backgroundColor: '#ffffff',
          borderRadius: '50%'
        },
        timeline: { start: 1, end: 15 }
      }
    ]
  },
  {
    id: 2,
    title: 'Corporate Presentation Intro',
    category: 'Presentations',
    duration: '30s',
    thumbnail: 'https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.9,
    downloads: 2.1,
    tags: ['Business', 'Corporate', 'Professional'],
    isPremium: true,
    elements: [
      {
        id: 'text-1',
        type: 'text',
        content: 'CORPORATE SOLUTIONS',
        x: 50,
        y: 60,
        width: 400,
        height: 40,
        style: {
          fontSize: 28,
          color: '#1f2937',
          fontWeight: 'bold'
        },
        timeline: { start: 0, end: 30 }
      },
      {
        id: 'text-2',
        type: 'text',
        content: 'Excellence in every detail',
        x: 50,
        y: 120,
        width: 350,
        height: 30,
        style: {
          fontSize: 16,
          color: '#6b7280',
          fontWeight: 'normal'
        },
        timeline: { start: 1.5, end: 30 }
      }
    ]
  },
  {
    id: 3,
    title: 'Dynamic Text Animation',
    category: 'Animations',
    duration: '10s',
    thumbnail: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.7,
    downloads: 3.5,
    tags: ['Typography', 'Motion', 'Text'],
    isPremium: false,
    elements: [
      {
        id: 'text-1',
        type: 'text',
        content: 'DYNAMIC',
        x: 100,
        y: 80,
        width: 200,
        height: 60,
        style: {
          fontSize: 36,
          color: '#ec4899',
          fontWeight: 'bold'
        },
        timeline: { start: 0, end: 10 }
      },
      {
        id: 'text-2',
        type: 'text',
        content: 'TEXT MOTION',
        x: 100,
        y: 140,
        width: 250,
        height: 40,
        style: {
          fontSize: 24,
          color: '#8b5cf6',
          fontWeight: 'normal'
        },
        timeline: { start: 1, end: 10 }
      }
    ]
  },
  {
    id: 4,
    title: 'E-commerce Product Ad',
    category: 'Ads',
    duration: '20s',
    thumbnail: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.6,
    downloads: 1.8,
    tags: ['E-commerce', 'Sales', 'Product'],
    isPremium: true,
    elements: [
      {
        id: 'text-1',
        type: 'text',
        content: 'FLASH SALE',
        x: 80,
        y: 50,
        width: 250,
        height: 50,
        style: {
          fontSize: 32,
          color: '#ef4444',
          fontWeight: 'bold'
        },
        timeline: { start: 0, end: 20 }
      },
      {
        id: 'text-2',
        type: 'text',
        content: '50% OFF Everything',
        x: 80,
        y: 110,
        width: 300,
        height: 35,
        style: {
          fontSize: 20,
          color: '#ffffff',
          fontWeight: 'normal'
        },
        timeline: { start: 1, end: 20 }
      }
    ]
  },
  {
    id: 5,
    title: 'Social Media Story Template',
    category: 'Social Media',
    duration: '12s',
    thumbnail: 'https://images.pexels.com/photos/1482476/pexels-photo-1482476.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.8,
    downloads: 4.2,
    tags: ['Instagram', 'Stories', 'Social'],
    isPremium: false,
    elements: [
      {
        id: 'text-1',
        type: 'text',
        content: 'Story Time',
        x: 120,
        y: 60,
        width: 200,
        height: 40,
        style: {
          fontSize: 28,
          color: '#ffffff',
          fontWeight: 'bold'
        },
        timeline: { start: 0, end: 12 }
      },
      {
        id: 'text-2',
        type: 'text',
        content: 'Share your moment',
        x: 120,
        y: 110,
        width: 220,
        height: 30,
        style: {
          fontSize: 16,
          color: '#e2e8f0',
          fontWeight: 'normal'
        },
        timeline: { start: 1.5, end: 12 }
      }
    ]
  },
  {
    id: 6,
    title: 'Minimalist Logo Reveal',
    category: 'Animations',
    duration: '8s',
    thumbnail: 'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 4.9,
    downloads: 2.7,
    tags: ['Logo', 'Minimalist', 'Reveal'],
    isPremium: true,
    elements: [
      {
        id: 'shape-1',
        type: 'shape',
        content: '',
        x: 220,
        y: 120,
        width: 80,
        height: 80,
        style: {
          backgroundColor: '#000000',
          borderRadius: '8px'
        },
        timeline: { start: 0, end: 8 }
      },
      {
        id: 'text-1',
        type: 'text',
        content: 'LOGO',
        x: 200,
        y: 220,
        width: 120,
        height: 30,
        style: {
          fontSize: 24,
          color: '#000000',
          fontWeight: 'bold'
        },
        timeline: { start: 2, end: 8 }
      }
    ]
  }
];

const categories = ['All', 'Social Media', 'Presentations', 'Ads', 'Animations'];

interface PreviewModalProps {
  template: typeof templates[0] | null;
  isOpen: boolean;
  onClose: () => void;
}

function PreviewModal({ template, isOpen, onClose }: PreviewModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  if (!template) return null;

  const duration = parseInt(template.duration);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (!isPlaying) {
      const interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false);
            clearInterval(interval);
            return 0;
          }
          return prev + 0.1;
        });
      }, 100);
    }
  };

  const resetPreview = () => {
    setCurrentTime(0);
    setIsPlaying(false);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const getBackgroundStyle = () => {
    switch (template.category) {
      case 'Social Media':
        return 'bg-gradient-to-br from-purple-600 to-blue-600';
      case 'Presentations':
        return 'bg-gradient-to-br from-gray-100 to-gray-300';
      case 'Ads':
        return 'bg-gradient-to-br from-red-500 to-orange-500';
      case 'Animations':
        return 'bg-gradient-to-br from-pink-500 to-purple-600';
      default:
        return 'bg-gradient-to-br from-purple-600 to-blue-600';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">{template.title} - Preview</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Preview Canvas */}
          <div className="flex justify-center">
            <div className={`relative rounded-lg shadow-2xl overflow-hidden ${getBackgroundStyle()}`} style={{ width: '640px', height: '360px' }}>
              {template.elements?.map((element) => {
                const isVisible = currentTime >= element.timeline.start && currentTime <= element.timeline.end;
                const animationDelay = Math.max(0, currentTime - element.timeline.start);
                
                if (!isVisible) return null;
                
                return (
                  <div
                    key={element.id}
                    className="absolute transition-all duration-500 ease-out"
                    style={{
                      left: `${element.x}px`,
                      top: `${element.y}px`,
                      width: `${element.width}px`,
                      height: `${element.height}px`,
                      transform: `translateY(${Math.max(0, 20 - animationDelay * 10)}px) scale(${Math.min(1, animationDelay * 0.5 + 0.5)})`,
                      opacity: Math.min(1, animationDelay * 2),
                    }}
                  >
                    {element.type === 'text' && (
                      <div
                        style={{
                          fontSize: `${element.style.fontSize}px`,
                          color: element.style.color,
                          fontWeight: element.style.fontWeight,
                        }}
                        className="w-full h-full flex items-center"
                      >
                        {element.content}
                      </div>
                    )}
                    {element.type === 'shape' && (
                      <div
                        className="w-full h-full"
                        style={{
                          backgroundColor: element.style.backgroundColor,
                          borderRadius: element.style.borderRadius,
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Preview Controls */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center justify-center space-x-4 mb-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={resetPreview}
              >
                <SkipBack className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={togglePlayPause}
                className="bg-purple-100 hover:bg-purple-200"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentTime(duration)}
              >
                <SkipForward className="w-4 h-4" />
              </Button>
              <span className="text-sm text-gray-600">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="relative bg-gray-200 rounded-full h-2 overflow-hidden">
              <div
                className="absolute top-0 left-0 bg-purple-600 h-full transition-all duration-100"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              />
            </div>
          </div>

          {/* Template Info */}
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center space-x-4">
              <Badge variant="secondary">{template.category}</Badge>
              <div className="flex items-center text-sm text-gray-500">
                <Star className="w-4 h-4 text-yellow-400 mr-1" />
                {template.rating}
              </div>
              <span className="text-sm text-gray-500">
                {template.downloads}k downloads
              </span>
            </div>
            <div className="flex space-x-2">
              <Link href={`/editor/${template.id}`}>
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                  <Edit3 className="w-4 h-4 mr-2" />
                  Customize
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewTemplate, setPreviewTemplate] = useState<typeof templates[0] | null>(null);

  const filteredTemplates = templates.filter(template => {
    const categoryMatch = selectedCategory === 'All' || template.category === selectedCategory;
    const searchMatch = template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return categoryMatch && searchMatch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Play className="w-4 h-4 text-white" />
              </div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                VideoTemplates
              </h1>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Templates</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
              <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">About</a>
              <Button variant="outline" size="sm">Sign In</Button>
              <Button size="sm" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                Get Started
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Create Stunning Videos with{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Professional Templates
            </span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Choose from hundreds of professionally designed video templates. 
            Customize, render, and export in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
              Browse Templates
            </Button>
            <Button size="lg" variant="outline">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-xl">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/80 border-white/30"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className={selectedCategory === category ? 
                      "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700" : 
                      "hover:bg-gray-100"
                    }
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTemplates.map((template) => (
            <Card key={template.id} className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
              <div className="relative">
                <img
                  src={template.thumbnail}
                  alt={template.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button 
                    size="sm" 
                    className="bg-white/90 text-black hover:bg-white"
                    onClick={() => setPreviewTemplate(template)}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Preview
                  </Button>
                </div>
                {template.isPremium && (
                  <Badge className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-orange-500">
                    <Star className="w-3 h-3 mr-1" />
                    Premium
                  </Badge>
                )}
                <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-md text-sm">
                  <Clock className="w-3 h-3 inline mr-1" />
                  {template.duration}
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-semibold text-lg text-gray-900 group-hover:text-purple-600 transition-colors">
                    {template.title}
                  </h3>
                  <div className="flex items-center text-sm text-gray-500">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    {template.rating}
                  </div>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary" className="text-xs">
                    {template.category}
                  </Badge>
                  <span className="text-sm text-gray-500">
                    {template.downloads}k downloads
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {template.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Link href={`/editor/${template.id}`} className="flex-1">
                    <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                      <Edit3 className="w-4 h-4 mr-2" />
                      Customize
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Preview Modal */}
      <PreviewModal 
        template={previewTemplate}
        isOpen={!!previewTemplate}
        onClose={() => setPreviewTemplate(null)}
      />

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                  <Play className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-lg font-bold">VideoTemplates</h3>
              </div>
              <p className="text-gray-400">
                Professional video templates for creators and businesses.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Templates</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Editor</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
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
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 VideoTemplates. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
