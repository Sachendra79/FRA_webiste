import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import {
  FileText,
  Download,
  Calendar as CalendarIcon,
  TrendingUp,
  BarChart3,
  PieChart,
  Map,
  Users,
  TreePine,
  Target,
  Filter,
  Eye,
  Share,
  Printer,
  RefreshCw
} from 'lucide-react';
import { format } from 'date-fns';

const Reports = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('monthly');
  const [selectedState, setSelectedState] = useState('all');
  const [dateRange, setDateRange] = useState<Date | undefined>(new Date());

  const reportTypes = [
    {
      title: 'FRA Implementation Progress',
      description: 'Comprehensive analysis of FRA claims processing across states',
      type: 'progress',
      icon: TrendingUp,
      lastGenerated: '2 hours ago',
      format: 'PDF, Excel',
      status: 'ready'
    },
    {
      title: 'State-wise Performance Dashboard',
      description: 'Comparative analysis of FRA implementation by state and district',
      type: 'dashboard',
      icon: BarChart3,
      lastGenerated: '4 hours ago',
      format: 'Interactive, PDF',
      status: 'ready'
    },
    {
      title: 'Beneficiary Impact Assessment',
      description: 'Socio-economic impact analysis of FRA implementation on tribal communities',
      type: 'impact',
      icon: Users,
      lastGenerated: '6 hours ago',
      format: 'PDF, Word',
      status: 'ready'
    },
    {
      title: 'Forest Cover Analysis',
      description: 'Satellite-based forest cover monitoring and conservation metrics',
      type: 'forest',
      icon: TreePine,
      lastGenerated: '8 hours ago',
      format: 'PDF, GIS',
      status: 'generating'
    },
    {
      title: 'Scheme Convergence Report',
      description: 'Analysis of CSS scheme integration with FRA implementation',
      type: 'schemes',
      icon: Target,
      lastGenerated: '1 day ago',
      format: 'Excel, PDF',
      status: 'ready'
    },
    {
      title: 'Geospatial Atlas Report',
      description: 'Comprehensive mapping and spatial analysis of FRA areas',
      type: 'atlas',
      icon: Map,
      lastGenerated: '12 hours ago',
      format: 'PDF, Interactive Map',
      status: 'ready'
    }
  ];

  const quickStats = [
    { label: 'Total Reports Generated', value: '1,234', trend: '+12%' },
    { label: 'Active Subscriptions', value: '89', trend: '+5%' },
    { label: 'Data Sources Connected', value: '15', trend: '0%' },
    { label: 'Automated Reports', value: '45', trend: '+8%' }
  ];

  const scheduledReports = [
    {
      name: 'Weekly FRA Progress Summary',
      frequency: 'Weekly - Mondays',
      recipients: 'State Nodal Officers (12)',
      nextRun: 'Tomorrow 9:00 AM',
      status: 'active'
    },
    {
      name: 'Monthly Implementation Dashboard',
      frequency: 'Monthly - 1st of month',
      recipients: 'Ministry Officials (5)',
      nextRun: 'Nov 1, 2024',
      status: 'active'
    },
    {
      name: 'Quarterly Impact Assessment',
      frequency: 'Quarterly',
      recipients: 'Policy Makers (8)',
      nextRun: 'Dec 1, 2024',
      status: 'active'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready': return 'text-success';
      case 'generating': return 'text-secondary';
      case 'active': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'ready': return 'bg-success text-success-foreground';
      case 'generating': return 'bg-secondary text-secondary-foreground';
      case 'active': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-government-blue-light to-white">
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <FileText className="h-8 w-8 text-primary" />
              Reports & Analytics
            </h1>
            <p className="text-muted-foreground mt-2">
              Comprehensive reporting and analytics for FRA implementation monitoring
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="government-outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Data
            </Button>
            <Button variant="government">
              <Download className="h-4 w-4 mr-2" />
              Bulk Export
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickStats.map((stat, index) => (
            <Card key={index} className="p-6 bg-gradient-card shadow-card border border-card-border animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-sm text-success mt-1">
                    {stat.trend}
                  </p>
                </div>
                <BarChart3 className="h-8 w-8 text-primary" />
              </div>
            </Card>
          ))}
        </div>

        {/* Report Filters */}
        <Card className="p-4 bg-card shadow-card border border-card-border">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex-1 min-w-48">
              <label className="text-sm font-medium text-foreground mb-2 block">Report Period</label>
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="yearly">Yearly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex-1 min-w-48">
              <label className="text-sm font-medium text-foreground mb-2 block">State/Region</label>
              <Select value={selectedState} onValueChange={setSelectedState}>
                <SelectTrigger>
                  <SelectValue placeholder="Select State" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All States</SelectItem>
                  <SelectItem value="odisha">Odisha</SelectItem>
                  <SelectItem value="chhattisgarh">Chhattisgarh</SelectItem>
                  <SelectItem value="jharkhand">Jharkhand</SelectItem>
                  <SelectItem value="madhya-pradesh">Madhya Pradesh</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1 min-w-48">
              <label className="text-sm font-medium text-foreground mb-2 block">Date Range</label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateRange ? format(dateRange, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={dateRange}
                    onSelect={setDateRange}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <Button variant="government" className="mt-6">
              <Filter className="h-4 w-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </Card>

        {/* Report Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reportTypes.map((report, index) => {
            const Icon = report.icon;
            return (
              <Card key={index} className="p-6 bg-card shadow-card border border-card-border hover:shadow-government transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{report.title}</h3>
                        <Badge className={getStatusBadgeColor(report.status)}>
                          {report.status}
                        </Badge>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-4">{report.description}</p>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Last Generated:</span>
                        <span className="font-medium text-foreground">{report.lastGenerated}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Format:</span>
                        <span className="font-medium text-foreground">{report.format}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  {report.status === 'ready' ? (
                    <>
                      <Button variant="government" size="sm" className="flex-1">
                        <Download className="h-4 w-4 mr-1" />
                        Download
                      </Button>
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Preview
                      </Button>
                    </>
                  ) : (
                    <Button variant="outline" size="sm" className="flex-1" disabled>
                      <RefreshCw className="h-4 w-4 mr-1 animate-spin" />
                      Generating...
                    </Button>
                  )}
                  <Button variant="ghost" size="sm">
                    <Share className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Scheduled Reports */}
        <Card className="p-6 bg-card shadow-card border border-card-border">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-foreground">Scheduled Reports</h3>
            <Button variant="government-outline">
              <Target className="h-4 w-4 mr-2" />
              Create Schedule
            </Button>
          </div>
          
          <div className="space-y-4">
            {scheduledReports.map((schedule, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{schedule.name}</h4>
                  <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                    <span>• {schedule.frequency}</span>
                    <span>• {schedule.recipients}</span>
                    <span>• Next: {schedule.nextRun}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={getStatusBadgeColor(schedule.status)}>
                    {schedule.status}
                  </Badge>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="p-6 bg-card shadow-card border border-card-border">
          <h3 className="text-xl font-semibold text-foreground mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: 'Custom Report', icon: FileText },
              { label: 'Data Export', icon: Download },
              { label: 'Print Reports', icon: Printer },
              { label: 'Share Dashboard', icon: Share }
            ].map((action, index) => {
              const Icon = action.icon;
              return (
                <Button key={index} variant="outline" className="h-16 flex flex-col gap-2">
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

export default Reports;