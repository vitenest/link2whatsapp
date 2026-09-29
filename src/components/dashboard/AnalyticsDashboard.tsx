'use client';

import { useState, useEffect } from 'react';
import { Download, Filter, MousePointerClick, Users, QrCode, MessageCircle } from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, 
  BarChart, Bar, PieChart, Pie, Cell 
} from 'recharts';

const COLORS = ['#25D366', '#128C7E', '#075E54', '#34B7F1', '#ECE5DD', '#DCF8C6'];

export function AnalyticsDashboard({ initialStats, links, campaigns }: any) {
  const [stats, setStats] = useState(initialStats);
  const [chartsData, setChartsData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Filters
  const [dateRange, setDateRange] = useState('30d'); // 7d, 30d, 90d, all
  const [filterType, setFilterType] = useState('ALL'); // ALL, LINK, QR, WIDGET
  const [filterCampaign, setFilterCampaign] = useState('ALL');
  const [filterSource, setFilterSource] = useState('ALL');

  useEffect(() => {
    fetchData();
  }, [dateRange, filterType, filterCampaign, filterSource]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const query = new URLSearchParams({
        dateRange,
        type: filterType,
        campaign: filterCampaign,
        source: filterSource
      });
      const res = await fetch(`/api/analytics?${query.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setStats(data.stats);
        setChartsData(data.charts);
      }
    } catch (e) {
      console.error('Failed to fetch analytics', e);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    const query = new URLSearchParams({
      dateRange,
      type: filterType,
      campaign: filterCampaign,
      source: filterSource
    });
    // Triggers download from API stream
    window.location.href = `/api/analytics/export?${query.toString()}`;
  };

  return (
    <div className="space-y-6">
      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-3 items-center w-full lg:w-auto">
          <div className="flex items-center text-gray-500 mr-2">
            <Filter size={18} className="mr-2" />
            <span className="font-medium text-sm">Filters:</span>
          </div>
          
          <select 
            value={dateRange} onChange={(e) => setDateRange(e.target.value)}
            className="bg-gray-50 border border-gray-200 text-sm rounded-lg px-3 py-2 focus:ring-[#25D366] focus:border-[#25D366]"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="all">All Time</option>
          </select>

          <select 
            value={filterType} onChange={(e) => setFilterType(e.target.value)}
            className="bg-gray-50 border border-gray-200 text-sm rounded-lg px-3 py-2 focus:ring-[#25D366] focus:border-[#25D366]"
          >
            <option value="ALL">All Types</option>
            <option value="LINK">Standard Links</option>
            <option value="QR">QR Codes</option>
            <option value="WIDGET">Widgets</option>
          </select>

          <select 
            value={filterCampaign} onChange={(e) => setFilterCampaign(e.target.value)}
            className="bg-gray-50 border border-gray-200 text-sm rounded-lg px-3 py-2 focus:ring-[#25D366] focus:border-[#25D366]"
          >
            <option value="ALL">All Campaigns</option>
            {campaigns.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>

          <select 
            value={filterSource} onChange={(e) => setFilterSource(e.target.value)}
            className="bg-gray-50 border border-gray-200 text-sm rounded-lg px-3 py-2 focus:ring-[#25D366] focus:border-[#25D366]"
          >
            <option value="ALL">All Sources</option>
            {/* These could be dynamic based on distinct sources, hardcoding common ones for UI */}
            <option value="instagram">Instagram</option>
            <option value="facebook">Facebook</option>
            <option value="google">Google</option>
            <option value="direct">Direct</option>
          </select>
        </div>

        <button 
          onClick={handleExport}
          className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors w-full lg:w-auto justify-center"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center text-gray-500 mb-2">
            <MousePointerClick size={20} className="mr-2 text-blue-500" />
            <h3 className="font-semibold">Total Clicks</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.totalClicks.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center text-gray-500 mb-2">
            <Users size={20} className="mr-2 text-purple-500" />
            <h3 className="font-semibold">Unique Visitors</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.uniqueVisitors.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center text-gray-500 mb-2">
            <QrCode size={20} className="mr-2 text-[#25D366]" />
            <h3 className="font-semibold">QR Scans</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.qrScans.toLocaleString()}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center text-gray-500 mb-2">
            <MessageCircle size={20} className="mr-2 text-orange-500" />
            <h3 className="font-semibold">Widget Clicks</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats.widgetClicks.toLocaleString()}</p>
        </div>
      </div>

      {/* Charts */}
      {loading && !chartsData ? (
        <div className="flex justify-center items-center h-64 text-gray-400">Loading analytics data...</div>
      ) : chartsData ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Timeline Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 lg:col-span-2">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Clicks Over Time</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartsData.timeline}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dx={-10} />
                  <RechartsTooltip 
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                    cursor={{stroke: '#e5e7eb', strokeWidth: 2}}
                  />
                  <Line type="monotone" dataKey="clicks" stroke="#25D366" strokeWidth={3} dot={false} activeDot={{r: 6, fill: '#25D366', stroke: '#fff', strokeWidth: 2}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Countries Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Top Countries</h3>
            <div className="h-[250px] w-full">
              {chartsData.countries.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartsData.countries} layout="vertical" margin={{top: 0, right: 0, left: 30, bottom: 0}}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f3f4f6" />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontSize: 13}} />
                    <RechartsTooltip cursor={{fill: '#f9fafb'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Bar dataKey="value" fill="#34B7F1" radius={[0, 4, 4, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-gray-400">No data available</div>
              )}
            </div>
          </div>

          {/* Devices Chart */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Devices</h3>
            <div className="h-[250px] w-full flex items-center">
              {chartsData.devices.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartsData.devices}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {chartsData.devices.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full w-full items-center justify-center text-gray-400">No data available</div>
              )}
              {chartsData.devices.length > 0 && (
                <div className="w-1/2">
                  {chartsData.devices.map((entry: any, index: number) => (
                    <div key={index} className="flex items-center mb-3">
                      <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                      <span className="text-sm text-gray-700 font-medium">{entry.name}</span>
                      <span className="text-sm text-gray-400 ml-auto">{entry.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Browsers */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Top Browsers</h3>
            <div className="h-[250px] w-full">
              {chartsData.browsers.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartsData.browsers} layout="vertical" margin={{top: 0, right: 0, left: 30, bottom: 0}}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f3f4f6" />
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontSize: 13}} />
                    <RechartsTooltip cursor={{fill: '#f9fafb'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Bar dataKey="value" fill="#075E54" radius={[0, 4, 4, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-gray-400">No data available</div>
              )}
            </div>
          </div>

          {/* Sources */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-6">Traffic Sources (UTM)</h3>
            <div className="h-[250px] w-full">
              {chartsData.sources.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartsData.sources}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#4b5563', fontSize: 12}} dx={-10} />
                    <RechartsTooltip cursor={{fill: '#f9fafb'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Bar dataKey="value" fill="#128C7E" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center text-gray-400">No data available</div>
              )}
            </div>
          </div>

        </div>
      ) : null}
    </div>
  );
}
