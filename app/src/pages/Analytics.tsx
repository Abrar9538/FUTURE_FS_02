import React, { useEffect, useState } from 'react';
import { leadService } from '@/services/leadService';
import type { LeadStats } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Calendar,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';

const Analytics: React.FC = () => {
  const [stats, setStats] = useState<LeadStats>({
    total: 0,
    new: 0,
    contacted: 0,
    converted: 0,
    lost: 0,
    conversionRate: 0
  });
  const [sourceData, setSourceData] = useState<{name: string, value: number}[]>([]);

  useEffect(() => {
    const statsData = leadService.getStats();
    setStats(statsData);

    // Calculate source distribution
    const leads = leadService.getAllLeads();
    const sourceMap = new Map<string, number>();
    leads.forEach(lead => {
      const count = sourceMap.get(lead.source) || 0;
      sourceMap.set(lead.source, count + 1);
    });
    
    const sourceArray = Array.from(sourceMap.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
    setSourceData(sourceArray);
  }, []);

  const statusData = [
    { name: 'New', value: stats.new, color: '#3b82f6' },
    { name: 'Contacted', value: stats.contacted, color: '#f59e0b' },
    { name: 'Converted', value: stats.converted, color: '#22c55e' },
    { name: 'Lost', value: stats.lost, color: '#ef4444' }
  ].filter(item => item.value > 0);

  const COLORS = ['#3b82f6', '#8b5cf6', '#f59e0b', '#22c55e', '#ef4444', '#06b6d4'];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground mt-1">
          Insights and performance metrics for your leads
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Leads</p>
                <p className="text-3xl font-bold mt-1">{stats.total}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-4 text-sm">
              <span className="text-muted-foreground">All time leads</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Conversion Rate</p>
                <p className="text-3xl font-bold mt-1">{stats.conversionRate}%</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                <Target className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-4 text-sm">
              {stats.conversionRate > 20 ? (
                <>
                  <ArrowUpRight className="w-4 h-4 text-green-600" />
                  <span className="text-green-600">Good performance</span>
                </>
              ) : (
                <>
                  <ArrowDownRight className="w-4 h-4 text-amber-600" />
                  <span className="text-amber-600">Needs improvement</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Converted</p>
                <p className="text-3xl font-bold mt-1">{stats.converted}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-4 text-sm">
              <span className="text-muted-foreground">
                {stats.total > 0 ? Math.round((stats.converted / stats.total) * 100) : 0}% of total leads
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Leads</p>
                <p className="text-3xl font-bold mt-1">{stats.new + stats.contacted}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-amber-50 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-amber-600" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-4 text-sm">
              <span className="text-muted-foreground">New + Contacted</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Lead Status Distribution</CardTitle>
            <CardDescription>
              Breakdown of leads by their current status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              {statusData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  No data available
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Source Distribution Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Leads by Source</CardTitle>
            <CardDescription>
              Distribution of leads based on their source
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              {sourceData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sourceData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" width={120} />
                    <Tooltip />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                      {sourceData.map((_entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  No data available
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Status Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Status Summary</CardTitle>
          <CardDescription>
            Detailed breakdown of lead statuses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-lg bg-blue-50 border border-blue-100">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="font-medium text-blue-900">New</span>
              </div>
              <p className="text-2xl font-bold text-blue-700">{stats.new}</p>
              <p className="text-sm text-blue-600">
                {stats.total > 0 ? Math.round((stats.new / stats.total) * 100) : 0}%
              </p>
            </div>

            <div className="p-4 rounded-lg bg-amber-50 border border-amber-100">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <span className="font-medium text-amber-900">Contacted</span>
              </div>
              <p className="text-2xl font-bold text-amber-700">{stats.contacted}</p>
              <p className="text-sm text-amber-600">
                {stats.total > 0 ? Math.round((stats.contacted / stats.total) * 100) : 0}%
              </p>
            </div>

            <div className="p-4 rounded-lg bg-green-50 border border-green-100">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="font-medium text-green-900">Converted</span>
              </div>
              <p className="text-2xl font-bold text-green-700">{stats.converted}</p>
              <p className="text-sm text-green-600">
                {stats.total > 0 ? Math.round((stats.converted / stats.total) * 100) : 0}%
              </p>
            </div>

            <div className="p-4 rounded-lg bg-red-50 border border-red-100">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="font-medium text-red-900">Lost</span>
              </div>
              <p className="text-2xl font-bold text-red-700">{stats.lost}</p>
              <p className="text-sm text-red-600">
                {stats.total > 0 ? Math.round((stats.lost / stats.total) * 100) : 0}%
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Analytics;
