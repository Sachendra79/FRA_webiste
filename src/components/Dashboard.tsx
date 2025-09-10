import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  MapPin,
  Users,
  FileCheck,
  TreePine,
  TrendingUp,
  AlertCircle,
  Calendar,
  BarChart3,
  Map,
  Download,
  Eye,
  ExternalLink
} from 'lucide-react';
import governmentBuilding from '@/assets/government-building.jpg';

const Dashboard = () => {
  const stats = [
    {
      title: 'Total FRA Claims',
      value: '2,45,678',
      change: '+12.3%',
      trend: 'up',
      icon: FileCheck,
      color: 'primary'
    },
    {
      title: 'Active Villages',
      value: '15,432',
      change: '+5.2%',
      trend: 'up',
      icon: MapPin,
      color: 'success'
    },
    {
      title: 'Beneficiaries',
      value: '8,76,543',
      change: '+8.7%',
      trend: 'up',
      icon: Users,
      color: 'secondary'
    },
    {
      title: 'Forest Cover (Ha)',
      value: '12,45,890',
      change: '-0.8%',
      trend: 'down',
      icon: TreePine,
      color: 'success'
    }
  ];

  const stateProgress = [
    { state: 'Odisha', claims: 45678, processed: 38900, percentage: 85 },
    { state: 'Chhattisgarh', claims: 52341, processed: 42100, percentage: 80 },
    { state: 'Jharkhand', claims: 38920, processed: 29500, percentage: 76 },
    { state: 'Madhya Pradesh', claims: 67432, processed: 48200, percentage: 71 },
    { state: 'Maharashtra', claims: 41289, processed: 28700, percentage: 69 }
  ];

  const recentActivities = [
    { action: 'New FRA claim digitized', location: 'Koraput District, Odisha', time: '2 hours ago', status: 'success' },
    { action: 'Satellite mapping completed', location: 'Bastar District, Chhattisgarh', time: '4 hours ago', status: 'info' },
    { action: 'Title verification pending', location: 'Gumla District, Jharkhand', time: '6 hours ago', status: 'warning' },
    { action: 'DSS recommendation generated', location: 'Dindori District, MP', time: '8 hours ago', status: 'info' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-government-blue-light to-white">
      <div className="container mx-auto p-6 space-y-6">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-lg bg-gradient-hero shadow-government">
          <div 
            className="absolute inset-0 opacity-20 bg-cover bg-center"
            style={{ backgroundImage: `url(${governmentBuilding})` }}
          />
          <div className="relative z-10 p-8 text-white">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-bold mb-4 animate-fade-in">
                Forest Rights Act Digital Portal
              </h1>
              <p className="text-lg mb-6 text-white/90">
                Comprehensive digital ecosystem for FRA implementation, monitoring, and decision support
                across tribal areas of India.
              </p>
              <div className="flex gap-3">
                <Button variant="secondary" size="lg" className="shadow-lg">
                  <Map className="h-5 w-5 mr-2" />
                  Open FRA Atlas
                </Button>
                <Button variant="outline" size="lg" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                  <BarChart3 className="h-5 w-5 mr-2" />
                  View Reports
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="p-6 bg-gradient-card shadow-card hover:shadow-government transition-all duration-300 border border-card-border animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold text-foreground">
                      {stat.value}
                    </p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className={`h-4 w-4 mr-1 ${
                        stat.trend === 'up' ? 'text-success' : 'text-destructive'
                      }`} />
                      <span className={`text-sm font-medium ${
                        stat.trend === 'up' ? 'text-success' : 'text-destructive'
                      }`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                    stat.color === 'primary' ? 'bg-primary/10 text-primary' :
                    stat.color === 'success' ? 'bg-success/10 text-success' :
                    'bg-secondary/10 text-secondary'
                  }`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* State-wise Progress */}
          <Card className="p-6 bg-card shadow-card border border-card-border">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-foreground">State-wise FRA Progress</h3>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
            <div className="space-y-4">
              {stateProgress.map((state, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">{state.state}</p>
                      <p className="text-sm text-muted-foreground">
                        {state.processed.toLocaleString()} / {state.claims.toLocaleString()} claims processed
                      </p>
                    </div>
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      {state.percentage}%
                    </Badge>
                  </div>
                  <Progress value={state.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Activities */}
          <Card className="p-6 bg-card shadow-card border border-card-border">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-foreground">Recent Activities</h3>
              <Button variant="outline" size="sm">
                <Eye className="h-4 w-4 mr-2" />
                View All
              </Button>
            </div>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className={`w-2 h-2 rounded-full mt-2 ${
                    activity.status === 'success' ? 'bg-success' :
                    activity.status === 'warning' ? 'bg-secondary' :
                    'bg-primary'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.location}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="shrink-0">
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="p-6 bg-card shadow-card border border-card-border">
          <h3 className="text-xl font-semibold text-foreground mb-6">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { label: 'Digitize Claims', icon: FileCheck, route: '/digitization' },
              { label: 'View Atlas', icon: Map, route: '/atlas' },
              { label: 'Generate Reports', icon: BarChart3, route: '/reports' },
              { label: 'DSS Analysis', icon: TreePine, route: '/dss' },
              { label: 'Asset Mapping', icon: MapPin, route: '/assets' },
              { label: 'Notifications', icon: AlertCircle, route: '/notifications' }
            ].map((action, index) => {
              const Icon = action.icon;
              return (
                <Button key={index} variant="outline" className="h-20 flex flex-col gap-2 hover:shadow-card transition-all">
                  <Icon className="h-6 w-6" />
                  <span className="text-xs">{action.label}</span>
                </Button>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;