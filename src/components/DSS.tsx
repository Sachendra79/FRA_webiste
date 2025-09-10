import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Brain,
  TrendingUp,
  Target,
  Users,
  Droplets,
  Zap,
  TreePine,
  MapPin,
  Calendar,
  CheckCircle,
  AlertTriangle,
  Clock,
  Download,
  Filter,
  RefreshCw
} from 'lucide-react';

const DSS = () => {
  const [selectedRegion, setSelectedRegion] = useState('odisha-koraput');
  const [analysisType, setAnalysisType] = useState('comprehensive');

  const regions = [
    { value: 'odisha-koraput', label: 'Koraput, Odisha' },
    { value: 'chhattisgarh-bastar', label: 'Bastar, Chhattisgarh' },
    { value: 'jharkhand-gumla', label: 'Gumla, Jharkhand' },
    { value: 'mp-dindori', label: 'Dindori, Madhya Pradesh' }
  ];

  const recommendations = [
    {
      scheme: 'Jal Jeevan Mission',
      priority: 'High',
      beneficiaries: 2340,
      budget: '₹12.5 Cr',
      timeline: '6 months',
      status: 'recommended',
      description: 'Water infrastructure development for 45 FRA villages with low water access index',
      confidence: 92
    },
    {
      scheme: 'PM-KISAN',
      priority: 'Medium',
      beneficiaries: 1876,
      budget: '₹8.2 Cr',
      timeline: '3 months',
      status: 'approved',
      description: 'Direct benefit transfer to eligible FRA patta holders for agricultural support',
      confidence: 89
    },
    {
      scheme: 'MGNREGA Plus',
      priority: 'High',
      beneficiaries: 3245,
      budget: '₹18.7 Cr',
      timeline: '12 months',
      status: 'in-progress',
      description: 'Employment generation through forest conservation and watershed development',
      confidence: 94
    },
    {
      scheme: 'Forest Rights Support',
      priority: 'Critical',
      beneficiaries: 1234,
      budget: '₹6.8 Cr',
      timeline: '4 months',
      status: 'recommended',
      description: 'Capacity building and infrastructure for community forest management',
      confidence: 96
    }
  ];

  const analytics = [
    { metric: 'Scheme Coverage', current: 67, target: 85, unit: '%' },
    { metric: 'Beneficiary Reach', current: 45678, target: 60000, unit: '' },
    { metric: 'Budget Utilization', current: 78, target: 95, unit: '%' },
    { metric: 'Implementation Score', current: 82, target: 90, unit: '%' }
  ];

  const impactMetrics = [
    { category: 'Water Access', before: 34, after: 78, improvement: '+44%' },
    { category: 'Forest Cover', before: 62, after: 71, improvement: '+9%' },
    { category: 'Employment Days', before: 120, after: 180, improvement: '+50%' },
    { category: 'Income Level', before: 15600, after: 23400, improvement: '+50%' }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'critical': return 'bg-destructive text-destructive-foreground';
      case 'high': return 'bg-secondary text-secondary-foreground';
      case 'medium': return 'bg-primary text-primary-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-success';
      case 'recommended': return 'text-secondary';
      case 'in-progress': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return CheckCircle;
      case 'recommended': return Target;
      case 'in-progress': return Clock;
      default: return AlertTriangle;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-government-blue-light to-white">
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Brain className="h-8 w-8 text-primary" />
              Decision Support System
            </h1>
            <p className="text-muted-foreground mt-2">
              AI-powered recommendations for Central Sector Schemes implementation
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="government-outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Analysis
            </Button>
            <Button variant="government">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Controls */}
        <Card className="p-4 bg-card shadow-card border border-card-border">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex-1 min-w-48">
              <label className="text-sm font-medium text-foreground mb-2 block">Select Region</label>
              <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Region" />
                </SelectTrigger>
                <SelectContent>
                  {regions.map(region => (
                    <SelectItem key={region.value} value={region.value}>
                      {region.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1 min-w-48">
              <label className="text-sm font-medium text-foreground mb-2 block">Analysis Type</label>
              <Select value={analysisType} onValueChange={setAnalysisType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Analysis" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="comprehensive">Comprehensive Analysis</SelectItem>
                  <SelectItem value="water">Water Resources Focus</SelectItem>
                  <SelectItem value="livelihood">Livelihood Enhancement</SelectItem>
                  <SelectItem value="forest">Forest Conservation</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="government" className="mt-6">
              <Target className="h-4 w-4 mr-2" />
              Generate Recommendations
            </Button>
          </div>
        </Card>

        <Tabs defaultValue="recommendations" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="recommendations">Scheme Recommendations</TabsTrigger>
            <TabsTrigger value="analytics">Performance Analytics</TabsTrigger>
            <TabsTrigger value="impact">Impact Assessment</TabsTrigger>
            <TabsTrigger value="monitoring">Real-time Monitoring</TabsTrigger>
          </TabsList>

          <TabsContent value="recommendations" className="space-y-6">
            <div className="grid gap-4">
              {recommendations.map((rec, index) => (
                <Card key={index} className="p-6 bg-card shadow-card border border-card-border hover:shadow-government transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-xl font-semibold text-foreground">{rec.scheme}</h3>
                        <Badge className={getPriorityColor(rec.priority)}>
                          {rec.priority} Priority
                        </Badge>
                        <div className="flex items-center gap-1">
                          {React.createElement(getStatusIcon(rec.status), { 
                            className: `h-4 w-4 ${getStatusColor(rec.status)}` 
                          })}
                          <span className={`text-sm capitalize ${getStatusColor(rec.status)}`}>
                            {rec.status.replace('-', ' ')}
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground mb-4">{rec.description}</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <Users className="h-6 w-6 mx-auto mb-1 text-primary" />
                          <div className="text-lg font-bold text-foreground">{rec.beneficiaries.toLocaleString()}</div>
                          <div className="text-xs text-muted-foreground">Beneficiaries</div>
                        </div>
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <TrendingUp className="h-6 w-6 mx-auto mb-1 text-success" />
                          <div className="text-lg font-bold text-foreground">{rec.budget}</div>
                          <div className="text-xs text-muted-foreground">Est. Budget</div>
                        </div>
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <Calendar className="h-6 w-6 mx-auto mb-1 text-secondary" />
                          <div className="text-lg font-bold text-foreground">{rec.timeline}</div>
                          <div className="text-xs text-muted-foreground">Timeline</div>
                        </div>
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <Target className="h-6 w-6 mx-auto mb-1 text-primary" />
                          <div className="text-lg font-bold text-foreground">{rec.confidence}%</div>
                          <div className="text-xs text-muted-foreground">Confidence</div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-muted-foreground">AI Confidence Score</span>
                          <span className="font-medium text-foreground">{rec.confidence}%</span>
                        </div>
                        <Progress value={rec.confidence} className="h-2" />
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2 ml-4">
                      <Button variant="government" size="sm">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      <Button variant="outline" size="sm">
                        <Filter className="h-4 w-4 mr-1" />
                        Details
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {analytics.map((metric, index) => (
                <Card key={index} className="p-6 bg-card shadow-card border border-card-border">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-foreground">{metric.metric}</h3>
                    <Badge variant="secondary">
                      {metric.current}{metric.unit}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Current</span>
                      <span className="font-medium">{metric.current}{metric.unit}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Target</span>
                      <span className="font-medium">{metric.target}{metric.unit}</span>
                    </div>
                    <Progress 
                      value={metric.unit === '%' ? metric.current : (metric.current / metric.target) * 100} 
                      className="h-3" 
                    />
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="impact" className="space-y-6">
            <Card className="p-6 bg-card shadow-card border border-card-border">
              <h3 className="text-xl font-semibold text-foreground mb-6">Impact Assessment - Before vs After Implementation</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {impactMetrics.map((impact, index) => (
                  <div key={index} className="text-center p-4 bg-gradient-card rounded-lg border">
                    <h4 className="font-medium text-foreground mb-4">{impact.category}</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Before</span>
                        <span className="font-medium">{impact.before.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">After</span>
                        <span className="font-medium">{impact.after.toLocaleString()}</span>
                      </div>
                      <Badge className="w-full justify-center bg-success/10 text-success">
                        {impact.improvement}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-6">
            <Card className="p-6 bg-card shadow-card border border-card-border">
              <h3 className="text-xl font-semibold text-foreground mb-4">Real-time Implementation Monitoring</h3>
              <div className="text-center py-8">
                <MapPin className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  Real-time monitoring dashboard with IoT integration coming soon...
                </p>
                <Button variant="government-outline" className="mt-4">
                  Set up Monitoring
                </Button>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DSS;