import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import {
  Database,
  Upload,
  FileText,
  Scan,
  CheckCircle,
  AlertTriangle,
  Clock,
  TrendingUp,
  Eye,
  Download,
  RefreshCw,
  Search,
  Filter,
  Bot,
  MapPin
} from 'lucide-react';

const DataDigitization = () => {
  const [uploadProgress, setUploadProgress] = useState(0);
  
  const processingStats = [
    { label: 'Documents Processed', value: '15,432', change: '+234 today', icon: FileText },
    { label: 'AI Extractions', value: '12,876', change: '+189 today', icon: Bot },
    { label: 'Verification Complete', value: '11,543', change: '+156 today', icon: CheckCircle },
    { label: 'Pending Review', value: '1,889', change: '+45 today', icon: Clock }
  ];

  const recentDocuments = [
    {
      id: 'FRA001234',
      name: 'Koraput Village IFR Claim',
      type: 'Individual Forest Rights',
      district: 'Koraput, Odisha',
      status: 'processed',
      confidence: 94,
      extractedData: 'Name: Ramesh Kumar, Area: 2.5 Ha',
      processedAt: '2 hours ago'
    },
    {
      id: 'FRA001235',
      name: 'Bastar Community Rights',
      type: 'Community Rights',
      district: 'Bastar, Chhattisgarh',
      status: 'processing',
      confidence: 0,
      extractedData: 'Processing...',
      processedAt: '5 minutes ago'
    },
    {
      id: 'FRA001236',
      name: 'Gumla CFR Document',
      type: 'Community Forest Resource',
      district: 'Gumla, Jharkhand',
      status: 'review',
      confidence: 87,
      extractedData: 'Community: Munda Tribe, Area: 150 Ha',
      processedAt: '1 hour ago'
    },
    {
      id: 'FRA001237',
      name: 'Dindori Title Verification',
      type: 'Title Verification',
      district: 'Dindori, MP',
      status: 'completed',
      confidence: 96,
      extractedData: 'Verified Title Holder: Sita Devi',
      processedAt: '3 hours ago'
    }
  ];

  const aiModels = [
    {
      name: 'Document OCR Engine',
      accuracy: '96.4%',
      processed: '15,432',
      status: 'active',
      lastUpdated: '2 hours ago'
    },
    {
      name: 'NER Entity Extractor',
      accuracy: '93.8%',
      processed: '14,567',
      status: 'active',
      lastUpdated: '1 hour ago'
    },
    {
      name: 'Classification Model',
      accuracy: '97.2%',
      processed: '15,001',
      status: 'active',
      lastUpdated: '30 minutes ago'
    },
    {
      name: 'Verification Engine',
      accuracy: '94.5%',
      processed: '12,876',
      status: 'training',
      lastUpdated: '4 hours ago'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-success';
      case 'processed': return 'text-primary';
      case 'processing': return 'text-secondary';
      case 'review': return 'text-orange-500';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return CheckCircle;
      case 'processed': return CheckCircle;
      case 'processing': return RefreshCw;
      case 'review': return AlertTriangle;
      default: return Clock;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-government-blue-light to-white">
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <Database className="h-8 w-8 text-primary" />
              Data Digitization Center
            </h1>
            <p className="text-muted-foreground mt-2">
              AI-powered digitization and standardization of FRA documents
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="government-outline">
              <Search className="h-4 w-4 mr-2" />
              Search Documents
            </Button>
            <Button variant="government">
              <Upload className="h-4 w-4 mr-2" />
              Upload Documents
            </Button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processingStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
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
                      {stat.change}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <Tabs defaultValue="documents" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="documents">Document Processing</TabsTrigger>
            <TabsTrigger value="upload">Bulk Upload</TabsTrigger>
            <TabsTrigger value="ai-models">AI Models</TabsTrigger>
            <TabsTrigger value="quality">Quality Control</TabsTrigger>
          </TabsList>

          <TabsContent value="documents" className="space-y-6">
            {/* Filters */}
            <Card className="p-4 bg-card shadow-card border border-card-border">
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex-1 min-w-64">
                  <Input placeholder="Search by document ID, village name, or district..." />
                </div>
                <Button variant="outline">
                  <Filter className="h-4 w-4 mr-2" />
                  Filters
                </Button>
                <Button variant="government-outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Results
                </Button>
              </div>
            </Card>

            {/* Documents List */}
            <div className="space-y-4">
              {recentDocuments.map((doc, index) => (
                <Card key={index} className="p-6 bg-card shadow-card border border-card-border hover:shadow-government transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-lg font-semibold text-foreground">{doc.name}</h3>
                        <Badge variant="secondary">{doc.type}</Badge>
                        <div className="flex items-center gap-1">
                          {React.createElement(getStatusIcon(doc.status), { 
                            className: `h-4 w-4 ${getStatusColor(doc.status)}` 
                          })}
                          <span className={`text-sm capitalize ${getStatusColor(doc.status)}`}>
                            {doc.status}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{doc.district}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">ID: {doc.id}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">{doc.processedAt}</span>
                        </div>
                      </div>

                      {doc.status !== 'processing' && (
                        <div className="mb-3">
                          <p className="text-sm font-medium text-foreground mb-1">Extracted Data:</p>
                          <p className="text-sm text-muted-foreground bg-muted/50 p-2 rounded">
                            {doc.extractedData}
                          </p>
                        </div>
                      )}

                      {doc.confidence > 0 && (
                        <div className="mb-4">
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="text-muted-foreground">AI Confidence Score</span>
                            <span className="font-medium text-foreground">{doc.confidence}%</span>
                          </div>
                          <Progress value={doc.confidence} className="h-2" />
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-2 ml-6">
                      <Button variant="government-outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      {doc.status === 'review' && (
                        <Button variant="success" size="sm">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-1" />
                        Export
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="upload" className="space-y-6">
            <Card className="p-8 bg-card shadow-card border border-card-border">
              <div className="text-center">
                <Upload className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">Bulk Document Upload</h3>
                <p className="text-muted-foreground mb-6">
                  Upload multiple FRA documents for AI-powered processing and digitization
                </p>
                
                <div className="border-2 border-dashed border-border rounded-lg p-8 mb-6">
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      <Button variant="government" size="lg">
                        <Upload className="h-5 w-5 mr-2" />
                        Choose Files or Drag & Drop
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Supported formats: PDF, JPG, PNG, TIFF • Max size: 10MB per file
                    </p>
                  </div>
                </div>

                {uploadProgress > 0 && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Uploading documents...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <Progress value={uploadProgress} className="h-2" />
                  </div>
                )}
              </div>
            </Card>

            <Card className="p-6 bg-card shadow-card border border-card-border">
              <h3 className="font-semibold text-foreground mb-4">Upload Guidelines</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-foreground mb-2">Document Types</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Individual Forest Rights (IFR) Claims</li>
                    <li>• Community Rights (CR) Documents</li>
                    <li>• Community Forest Resource (CFR) Rights</li>
                    <li>• Title Verification Documents</li>
                    <li>• Survey Settlement Records</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-foreground mb-2">Quality Requirements</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Clear, high-resolution scans (min 300 DPI)</li>
                    <li>• Properly oriented documents</li>
                    <li>• Complete pages without cuts</li>
                    <li>• Minimal shadows or distortion</li>
                    <li>• Text should be clearly readable</li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="ai-models" className="space-y-6">
            <div className="grid gap-4">
              {aiModels.map((model, index) => (
                <Card key={index} className="p-6 bg-card shadow-card border border-card-border">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">{model.name}</h3>
                        <Badge className={model.status === 'active' ? 'bg-success text-success-foreground' : 'bg-secondary text-secondary-foreground'}>
                          {model.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <div className="text-lg font-bold text-foreground">{model.accuracy}</div>
                          <div className="text-xs text-muted-foreground">Accuracy</div>
                        </div>
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <div className="text-lg font-bold text-foreground">{model.processed}</div>
                          <div className="text-xs text-muted-foreground">Documents Processed</div>
                        </div>
                        <div className="text-center p-3 bg-muted/50 rounded-lg">
                          <div className="text-lg font-bold text-foreground">{model.lastUpdated}</div>
                          <div className="text-xs text-muted-foreground">Last Updated</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2 ml-6">
                      <Button variant="government-outline" size="sm">
                        <Eye className="h-4 w-4 mr-1" />
                        Monitor
                      </Button>
                      <Button variant="outline" size="sm">
                        <RefreshCw className="h-4 w-4 mr-1" />
                        Retrain
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="quality" className="space-y-6">
            <Card className="p-6 bg-card shadow-card border border-card-border">
              <h3 className="text-xl font-semibold text-foreground mb-4">Quality Control Dashboard</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gradient-card rounded-lg border">
                  <CheckCircle className="h-12 w-12 mx-auto text-success mb-3" />
                  <div className="text-2xl font-bold text-foreground">94.2%</div>
                  <div className="text-sm text-muted-foreground">Overall Accuracy</div>
                </div>
                <div className="text-center p-6 bg-gradient-card rounded-lg border">
                  <AlertTriangle className="h-12 w-12 mx-auto text-secondary mb-3" />
                  <div className="text-2xl font-bold text-foreground">156</div>
                  <div className="text-sm text-muted-foreground">Pending Review</div>
                </div>
                <div className="text-center p-6 bg-gradient-card rounded-lg border">
                  <TrendingUp className="h-12 w-12 mx-auto text-primary mb-3" />
                  <div className="text-2xl font-bold text-foreground">+5.2%</div>
                  <div className="text-sm text-muted-foreground">Quality Improvement</div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DataDigitization;