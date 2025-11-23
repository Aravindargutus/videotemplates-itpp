'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Download, 
  Save, 
  Undo, 
  Redo,
  Type,
  Image,
  Music,
  Palette,
  Settings,
  ArrowLeft,
  Volume2
} from 'lucide-react';
import Link from 'next/link';

interface TemplateData {
  id: number;
  title: string;
  duration: number;
  elements: {
    id: string;
    type: 'text' | 'image' | 'shape';
    content: string;
    x: number;
    y: number;
    width: number;
    height: number;
    style: {
      fontSize?: number;
      color?: string;
      fontWeight?: string;
      backgroundColor?: string;
    };
    timeline: {
      start: number;
      end: number;
    };
  }[];
}

const templateData: TemplateData = {
  id: 1,
  title: 'Modern Product Showcase',
  duration: 15,
  elements: [
    {
      id: 'text-1',
      type: 'text',
      content: 'Your Product Name',
      x: 50,
      y: 20,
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
      y: 85,
      width: 400,
      height: 30,
      style: {
        fontSize: 18,
        color: '#e2e8f0',
        fontWeight: 'normal'
      },
      timeline: { start: 2, end: 15 }
    }
  ]
};

export default function Editor({ params }: { params: { id: string } }) {
  const [template, setTemplate] = useState<TemplateData>(templateData);
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeTab, setActiveTab] = useState('text');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const selectedElementData = template.elements.find(el => el.id === selectedElement);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= template.duration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.1;
        });
      }, 100);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, template.duration]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleElementUpdate = (elementId: string, updates: Partial<TemplateData['elements'][0]>) => {
    setTemplate(prev => ({
      ...prev,
      elements: prev.elements.map(el => 
        el.id === elementId ? { ...el, ...updates } : el
      )
    }));
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <h1 className="text-xl font-semibold text-gray-900">{template.title}</h1>
            <Badge variant="secondary">Editing</Badge>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Undo className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Redo className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm">
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Left Sidebar - Tools */}
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 m-4">
              <TabsTrigger value="text" className="flex items-center">
                <Type className="w-4 h-4" />
              </TabsTrigger>
              <TabsTrigger value="media" className="flex items-center">
                <Image className="w-4 h-4" />
              </TabsTrigger>
              <TabsTrigger value="audio" className="flex items-center">
                <Music className="w-4 h-4" />
              </TabsTrigger>
              <TabsTrigger value="style" className="flex items-center">
                <Palette className="w-4 h-4" />
              </TabsTrigger>
            </TabsList>

            <TabsContent value="text" className="px-4 pb-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Text Properties</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {selectedElementData && selectedElementData.type === 'text' ? (
                    <>
                      <div>
                        <Label htmlFor="text-content" className="text-sm">Content</Label>
                        <Input
                          id="text-content"
                          value={selectedElementData.content}
                          onChange={(e) => handleElementUpdate(selectedElement!, { content: e.target.value })}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label htmlFor="font-size" className="text-sm">Font Size</Label>
                        <Slider
                          value={[selectedElementData.style.fontSize || 16]}
                          onValueChange={([value]) => 
                            handleElementUpdate(selectedElement!, { 
                              style: { ...selectedElementData.style, fontSize: value }
                            })
                          }
                          max={72}
                          min={8}
                          step={1}
                          className="mt-2"
                        />
                        <span className="text-xs text-gray-500">{selectedElementData.style.fontSize || 16}px</span>
                      </div>
                      <div>
                        <Label htmlFor="text-color" className="text-sm">Color</Label>
                        <Input
                          id="text-color"
                          type="color"
                          value={selectedElementData.style.color || '#000000'}
                          onChange={(e) => 
                            handleElementUpdate(selectedElement!, { 
                              style: { ...selectedElementData.style, color: e.target.value }
                            })
                          }
                          className="mt-1 h-10"
                        />
                      </div>
                    </>
                  ) : (
                    <p className="text-sm text-gray-500">Select a text element to edit its properties</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="media" className="px-4 pb-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Media Library</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="aspect-square bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-purple-300 transition-colors">
                        <Image className="w-6 h-6 text-gray-400" />
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    <Image className="w-4 h-4 mr-2" />
                    Add Media
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="audio" className="px-4 pb-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Audio Tracks</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Music className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">Background Music</span>
                      </div>
                      <Button size="sm" variant="ghost">
                        <Volume2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    <Music className="w-4 h-4 mr-2" />
                    Add Audio
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="style" className="px-4 pb-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Style Options</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm">Background</Label>
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      {['#8B5CF6', '#3B82F6', '#14B8A6'].map((color) => (
                        <div
                          key={color}
                          className="aspect-square rounded-lg border-2 border-gray-200 cursor-pointer hover:border-purple-300 transition-colors"
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm">Animation Style</Label>
                    <div className="space-y-2 mt-2">
                      {['Fade In', 'Slide Up', 'Scale In'].map((animation) => (
                        <Button key={animation} variant="outline" size="sm" className="w-full justify-start">
                          {animation}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Main Canvas Area */}
        <div className="flex-1 flex flex-col">
          {/* Canvas */}
          <div className="flex-1 bg-gray-100 p-8 flex items-center justify-center">
            <div className="relative bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg shadow-2xl overflow-hidden" style={{ width: '640px', height: '360px' }}>
              {template.elements.map((element) => {
                const isVisible = currentTime >= element.timeline.start && currentTime <= element.timeline.end;
                
                if (!isVisible) return null;
                
                return (
                  <div
                    key={element.id}
                    className={`absolute cursor-pointer transition-all duration-200 ${
                      selectedElement === element.id ? 'ring-2 ring-yellow-400 ring-offset-2' : ''
                    }`}
                    style={{
                      left: `${element.x}px`,
                      top: `${element.y}px`,
                      width: `${element.width}px`,
                      height: `${element.height}px`,
                    }}
                    onClick={() => setSelectedElement(element.id)}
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
                  </div>
                );
              })}
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white border-t border-gray-200 p-4">
            <div className="flex items-center space-x-4 mb-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCurrentTime(0)}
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
                onClick={() => setCurrentTime(template.duration)}
              >
                <SkipForward className="w-4 h-4" />
              </Button>
              <span className="text-sm text-gray-600">
                {formatTime(currentTime)} / {formatTime(template.duration)}
              </span>
            </div>

            {/* Timeline Track */}
            <div className="relative bg-gray-100 rounded-lg h-16 overflow-hidden">
              <div
                className="absolute top-0 bg-purple-200 h-full transition-all duration-100"
                style={{ width: `${(currentTime / template.duration) * 100}%` }}
              />
              <div
                className="absolute top-0 w-1 bg-purple-600 h-full transition-all duration-100"
                style={{ left: `${(currentTime / template.duration) * 100}%` }}
              />
              
              {/* Element Timeline Bars */}
              {template.elements.map((element, index) => (
                <div
                  key={element.id}
                  className="absolute bg-blue-400 rounded-sm cursor-pointer hover:bg-blue-500 transition-colors"
                  style={{
                    left: `${(element.timeline.start / template.duration) * 100}%`,
                    width: `${((element.timeline.end - element.timeline.start) / template.duration) * 100}%`,
                    top: `${8 + index * 20}px`,
                    height: '16px'
                  }}
                  onClick={() => setSelectedElement(element.id)}
                >
                  <div className="text-xs text-white px-2 leading-4 truncate">
                    {element.content || element.type}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}