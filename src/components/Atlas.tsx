import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Map,
  Layers,
  Search,
  Filter,
  Download,
  ZoomIn,
  ZoomOut,
  MapPin,
  TreePine,
  Users,
  FileText,
  Settings,
  Eye,
  EyeOff
} from 'lucide-react';
import forestSatelliteMap from '@/assets/forest-satellite-map.jpg';

const Atlas = () => {
  const [selectedState, setSelectedState] = useState('odisha');
  const [selectedLayer, setSelectedLayer] = useState('fra-claims');
  const [searchQuery, setSearchQuery] = useState('');
  
  const states = [
    { value: 'odisha', label: 'Odisha' },
    { value: 'chhattisgarh', label: 'Chhattisgarh' },
    { value: 'jharkhand', label: 'Jharkhand' },
    { value: 'madhya-pradesh', label: 'Madhya Pradesh' },
    { value: 'maharashtra', label: 'Maharashtra' }
  ];

  const mapLayers = [
    { id: 'fra-claims', name: 'FRA Claims', count: '45,678', active: true, color: 'bg-primary' },
    { id: 'forest-cover', name: 'Forest Cover', count: '1.2M Ha', active: true, color: 'bg-success' },
    { id: 'tribal-villages', name: 'Tribal Villages', count: '12,456', active: true, color: 'bg-secondary' },
    { id: 'water-bodies', name: 'Water Bodies', count: '8,934', active: false, color: 'bg-blue-500' },
    { id: 'infrastructure', name: 'Infrastructure', count: '2,345', active: false, color: 'bg-gray-500' },
    { id: 'boundaries', name: 'Administrative', count: '456', active: true, color: 'bg-purple-500' }
  ];

  const statistics = [
    { label: 'Total Area (sq km)', value: '45,678' },
    { label: 'Forest Cover %', value: '67.8%' },
    { label: 'Active Claims', value: '2,345' },
    { label: 'Approved Claims', value: '1,987' }
  ];

  const recentUpdates = [
    { village: 'Koraput Village', district: 'Koraput', action: 'New claim registered', time: '2 hours ago' },
    { village: 'Bastar Village', district: 'Bastar', action: 'Satellite data updated', time: '4 hours ago' },
    { village: 'Gumla Village', district: 'Gumla', action: 'Title verification completed', time: '6 hours ago' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-government-blue-light to-white">
      <div className="container mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">FRA Atlas</h1>
          <p className="text-muted-foreground">
            Interactive geospatial visualization of Forest Rights Act implementation across India
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Controls Panel */}
          <div className="lg:col-span-1 space-y-4">
            <Card className="p-4 bg-card shadow-card border border-card-border">
              <h3 className="font-semibold text-foreground mb-4 flex items-center">
                <Settings className="h-5 w-5 mr-2" />
                Map Controls
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">State/UT</label>
                  <Select value={selectedState} onValueChange={setSelectedState}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select State" />
                    </SelectTrigger>
                    <SelectContent>
                      {states.map(state => (
                        <SelectItem key={state.value} value={state.value}>
                          {state.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Search Location</label>
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Village, Block, District..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="government-outline" size="sm" className="flex-1">
                    <ZoomIn className="h-4 w-4 mr-1" />
                    Zoom In
                  </Button>
                  <Button variant="government-outline" size="sm" className="flex-1">
                    <ZoomOut className="h-4 w-4 mr-1" />
                    Zoom Out
                  </Button>
                </div>
              </div>
            </Card>

            <Card className="p-4 bg-card shadow-card border border-card-border">
              <h3 className="font-semibold text-foreground mb-4 flex items-center">
                <Layers className="h-5 w-5 mr-2" />
                Map Layers
              </h3>
              
              <div className="space-y-2">
                {mapLayers.map(layer => (
                  <div key={layer.id} className="flex items-center justify-between p-2 rounded hover:bg-muted/50">
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                        {layer.active ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                      </Button>
                      <div className={`w-3 h-3 rounded ${layer.color}`} />
                      <span className="text-sm font-medium">{layer.name}</span>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {layer.count}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-4 bg-card shadow-card border border-card-border">
              <h3 className="font-semibold text-foreground mb-4">Statistics</h3>
              <div className="space-y-3">
                {statistics.map((stat, index) => (
                  <div key={index} className="flex justify-between">
                    <span className="text-sm text-muted-foreground">{stat.label}</span>
                    <span className="text-sm font-medium text-foreground">{stat.value}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Map Section */}
          <div className="lg:col-span-3">
            <Card className="bg-card shadow-government border border-card-border overflow-hidden">
              <div className="p-4 border-b border-card-border bg-gradient-to-r from-government-blue-light to-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Map className="h-5 w-5 text-primary" />
                    <h3 className="font-semibold text-foreground">Interactive FRA Atlas - {states.find(s => s.value === selectedState)?.label}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-1" />
                      Filters
                    </Button>
                    <Button variant="government-outline" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      Export
                    </Button>
                  </div>
                </div>
              </div>
              
              {/* Map Area */}
              <div className="relative h-96 lg:h-[500px]">
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${forestSatelliteMap})` }}
                />
                
                {/* Map Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                
                {/* Sample Data Points */}
                <div className="absolute top-1/4 left-1/3 animate-pulse">
                  <div className="w-3 h-3 bg-primary rounded-full shadow-lg"></div>
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs shadow-lg whitespace-nowrap">
                    Koraput - 234 Claims
                  </div>
                </div>
                
                <div className="absolute top-2/3 left-1/2 animate-pulse" style={{ animationDelay: '1s' }}>
                  <div className="w-3 h-3 bg-success rounded-full shadow-lg"></div>
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs shadow-lg whitespace-nowrap">
                    Bastar - Forest Cover 78%
                  </div>
                </div>
                
                <div className="absolute top-1/2 right-1/4 animate-pulse" style={{ animationDelay: '2s' }}>
                  <div className="w-3 h-3 bg-secondary rounded-full shadow-lg"></div>
                  <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs shadow-lg whitespace-nowrap">
                    Gumla - 187 Villages
                  </div>
                </div>

                {/* Map Legend */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-lg">
                  <h4 className="text-sm font-medium mb-2">Legend</h4>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-xs">FRA Claims</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span className="text-xs">Forest Cover</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-secondary rounded-full"></div>
                      <span className="text-xs">Tribal Villages</span>
                    </div>
                  </div>
                </div>

                {/* Zoom Controls */}
                <div className="absolute top-4 right-4 flex flex-col gap-1">
                  <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-white/95">
                    <ZoomIn className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm" className="w-8 h-8 p-0 bg-white/95">
                    <ZoomOut className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>

            {/* Recent Updates */}
            <Card className="mt-6 p-4 bg-card shadow-card border border-card-border">
              <h3 className="font-semibold text-foreground mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2" />
                Recent Updates
              </h3>
              <div className="space-y-3">
                {recentUpdates.map((update, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-primary" />
                      <div>
                        <p className="font-medium text-foreground">{update.village}, {update.district}</p>
                        <p className="text-sm text-muted-foreground">{update.action}</p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">{update.time}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Atlas;