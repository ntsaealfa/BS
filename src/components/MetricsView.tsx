import { useState } from 'react';
import { BarChart3, TrendingUp, ShieldAlert, CheckCircle, Activity, Award, Calendar, Users2, HelpCircle } from 'lucide-react';

export default function MetricsView() {
  const [timeframe, setTimeframe] = useState<'Month' | 'Quarter' | 'Year'>('Month');
  const [activeChart, setActiveChart] = useState<'adoption' | 'tickets'>('adoption');
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [hoveredLineDot, setHoveredLineDot] = useState<number | null>(null);

  // Department adoption data
  const adoptionData = [
    { dept: 'Human Resources', apps: 8, executions: 1420, color: '#0078d4' },
    { dept: 'Finance', apps: 12, executions: 2890, color: '#107c10' },
    { dept: 'Operations', apps: 15, executions: 4210, color: '#002d50' },
    { dept: 'IT Support', apps: 6, executions: 980, color: '#5c2d91' },
    { dept: 'Legal', apps: 3, executions: 410, color: '#a4262c' }
  ];

  // Ticket volume trends over months
  const monthlyTrends = [
    { month: 'Jan', opened: 24, resolved: 22 },
    { month: 'Feb', opened: 28, resolved: 25 },
    { month: 'Mar', opened: 35, resolved: 32 },
    { month: 'Apr', opened: 42, resolved: 38 },
    { month: 'May', opened: 48, resolved: 45 },
    { month: 'Jun', opened: 52, resolved: 49 },
    { month: 'Jul', opened: 38, resolved: 35 } // Current Partial
  ];

  const maxAdoptionExecutions = Math.max(...adoptionData.map(d => d.executions));
  const maxTrendsOpened = Math.max(...monthlyTrends.map(t => t.opened));

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top action header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-semibold text-2xl text-[#323130]">System Adoption &amp; Performance Audit</h2>
          <p className="text-xs text-[#605e5c]">Monitor low-code solution engagement, platform API executions, and helpdesk resolution times</p>
        </div>
        <div className="flex gap-1 bg-white p-1 rounded border border-[#edebe9]">
          {(['Month', 'Quarter', 'Year'] as const).map(tf => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-all cursor-pointer ${
                timeframe === tf
                  ? 'bg-[var(--color-primary)] text-white shadow-sm'
                  : 'text-[#605e5c] hover:bg-[#f3f2f1]'
              }`}
            >
              This {tf}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Stats Panel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Stat 1: Total executions */}
        <div className="bg-white p-5 rounded border border-[#edebe9] shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-[#605e5c] uppercase tracking-wider block">Flow Executions</span>
            <h4 className="text-2xl font-semibold text-[#323130]">9,910</h4>
            <span className="text-[10px] text-[#107c10] font-semibold block">↑ 18.2% from last month</span>
          </div>
          <div className="p-3 bg-green-50 text-[#107c10] rounded">
            <Activity className="w-5 h-5" />
          </div>
        </div>

        {/* Stat 2: Active Users */}
        <div className="bg-white p-5 rounded border border-[#edebe9] shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-[#605e5c] uppercase tracking-wider block">Active Intranet Users</span>
            <h4 className="text-2xl font-semibold text-[#323130]">2,410</h4>
            <span className="text-[10px] text-[#107c10] font-semibold block">↑ 4.1% user retention</span>
          </div>
          <div className="p-3 bg-blue-50 text-[var(--color-primary)] rounded">
            <Users2 className="w-5 h-5" />
          </div>
        </div>

        {/* Stat 3: SLA compliance rate */}
        <div className="bg-white p-5 rounded border border-[#edebe9] shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-[#605e5c] uppercase tracking-wider block">SLA Compliance Rate</span>
            <h4 className="text-2xl font-semibold text-[#323130]">96.8%</h4>
            <span className="text-[10px] text-[#107c10] font-semibold block">Target: 95.0% compliance</span>
          </div>
          <div className="p-3 bg-purple-50 text-[#5c2d91] rounded">
            <Award className="w-5 h-5" />
          </div>
        </div>

        {/* Stat 4: Average ticket resolution duration */}
        <div className="bg-white p-5 rounded border border-[#edebe9] shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-[#605e5c] uppercase tracking-wider block">Avg Resolution Time</span>
            <h4 className="text-2xl font-semibold text-[#323130]">2.4 hrs</h4>
            <span className="text-[10px] text-[#107c10] font-semibold block">↓ 12 mins saved per ticket</span>
          </div>
          <div className="p-3 bg-red-50 text-[#a4262c] rounded">
            <Calendar className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Primary Analytical Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Main dynamic chart (Dept Apps or Ticket volumes) */}
        <div className="lg:col-span-2 bg-white rounded shadow-sm border border-[#edebe9] p-6 space-y-6">
          <div className="flex justify-between items-center border-b border-[#edebe9] pb-4">
            <div className="flex gap-4">
              <button
                onClick={() => setActiveChart('adoption')}
                className={`font-semibold text-sm pb-2 relative transition-colors cursor-pointer ${
                  activeChart === 'adoption' ? 'text-[var(--color-primary)] font-bold' : 'text-[#605e5c] hover:text-[#323130]'
                }`}
              >
                Workflow Usage by Department
                {activeChart === 'adoption' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-primary)]" />
                )}
              </button>
              <button
                onClick={() => setActiveChart('tickets')}
                className={`font-semibold text-sm pb-2 relative transition-colors cursor-pointer ${
                  activeChart === 'tickets' ? 'text-[var(--color-primary)] font-bold' : 'text-[#605e5c] hover:text-[#323130]'
                }`}
              >
                Helpdesk SLA Trends
                {activeChart === 'tickets' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-primary)]" />
                )}
              </button>
            </div>
            
            <div className="text-[10px] text-[#605e5c] font-semibold uppercase flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded bg-[var(--color-primary)]" /> Total API Call Triggers
            </div>
          </div>

          {/* Render Active Chart inside clean responsive wrapper */}
          <div className="relative w-full h-82 bg-[#f3f2f1]/40 rounded border border-gray-100 flex items-end px-6 py-4 justify-between">
            {activeChart === 'adoption' ? (
              // 1. Department Adoption custom SVG bar chart
              <div className="w-full h-full flex flex-col justify-between">
                <div className="w-full flex-1 flex items-end justify-between px-2 pt-6">
                  {adoptionData.map((d, index) => {
                    const heightPercent = (d.executions / maxAdoptionExecutions) * 80; // Scale to max 80%
                    return (
                      <div 
                        key={index} 
                        className="flex flex-col items-center flex-1 group"
                        onMouseEnter={() => setHoveredBar(index)}
                        onMouseLeave={() => setHoveredBar(null)}
                      >
                        {/* Interactive Tooltip popup */}
                        <div className={`absolute top-2 bg-[#323130] text-white px-2.5 py-1 rounded shadow text-[10px] transition-all duration-200 pointer-events-none ${
                          hoveredBar === index ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                        }`}>
                          <p className="font-bold">{d.dept}</p>
                          <p className="mt-0.5">{d.executions} trigger runs · {d.apps} live apps</p>
                        </div>

                        {/* Interactive SVG / Bar */}
                        <div 
                          className="w-10 rounded-t transition-all duration-300 group-hover:opacity-90 group-hover:scale-105"
                          style={{ 
                            height: `${heightPercent}%`, 
                            backgroundColor: hoveredBar === index ? 'var(--color-primary)' : d.color,
                            boxShadow: hoveredBar === index ? '0 4px 6px -1px rgba(0, 120, 212, 0.2)' : 'none'
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
                {/* Horizontal label axis */}
                <div className="flex justify-between items-center text-[10px] font-semibold text-[#605e5c] border-t border-[#edebe9] pt-3 mt-2">
                  {adoptionData.map((d, i) => (
                    <span key={i} className="flex-1 text-center truncate px-1 max-w-[100px]" title={d.dept}>
                      {d.dept.split(' ')[0]}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              // 2. Ticket SLA trends custom line vector
              <div className="w-full h-full flex flex-col justify-between">
                {/* Standard SVG line representation */}
                <div className="w-full flex-1 relative pt-10">
                  <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                    {/* Grid Lines */}
                    <line x1="0" y1="50" x2="500" y2="50" stroke="#edebe9" strokeDasharray="3" />
                    <line x1="0" y1="100" x2="500" y2="100" stroke="#edebe9" strokeDasharray="3" />
                    <line x1="0" y1="150" x2="500" y2="150" stroke="#edebe9" strokeDasharray="3" />
                    
                    {/* Line path Opened Tickets */}
                    <path
                      d="M 20 160 L 100 130 L 180 110 L 260 80 L 340 60 L 420 40 L 480 80"
                      fill="none"
                      stroke="var(--color-primary)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    {/* Line path Resolved Tickets */}
                    <path
                      d="M 20 170 L 100 145 L 180 120 L 260 95 L 340 70 L 420 50 L 480 90"
                      fill="none"
                      stroke="#107c10"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray="4"
                    />

                    {/* Interactive dots */}
                    {[
                      { x: 20, y: 160, data: monthlyTrends[0] },
                      { x: 100, y: 130, data: monthlyTrends[1] },
                      { x: 180, y: 110, data: monthlyTrends[2] },
                      { x: 260, y: 80, data: monthlyTrends[3] },
                      { x: 340, y: 60, data: monthlyTrends[4] },
                      { x: 420, y: 40, data: monthlyTrends[5] },
                      { x: 480, y: 80, data: monthlyTrends[6] }
                    ].map((dot, index) => (
                      <g key={index} className="cursor-pointer" onMouseEnter={() => setHoveredLineDot(index)} onMouseLeave={() => setHoveredLineDot(null)}>
                        <circle
                          cx={dot.x}
                          cy={dot.y}
                          r={hoveredLineDot === index ? 7 : 5}
                          fill="var(--color-primary)"
                          stroke="white"
                          strokeWidth="2"
                        />
                      </g>
                    ))}
                  </svg>

                  {/* Dot Tooltip overlay */}
                  {hoveredLineDot !== null && (
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-[#323130] text-white px-3 py-1.5 rounded shadow text-[10px] z-20">
                      <p className="font-bold">Month: {monthlyTrends[hoveredLineDot].month}</p>
                      <p className="mt-0.5 text-white/90">
                        Opened: {monthlyTrends[hoveredLineDot].opened} • Resolved: {monthlyTrends[hoveredLineDot].resolved}
                      </p>
                    </div>
                  )}
                </div>

                {/* Axis labels */}
                <div className="flex justify-between items-center text-[10px] font-semibold text-[#605e5c] border-t border-[#edebe9] pt-3 mt-2 px-1">
                  {monthlyTrends.map((t, i) => (
                    <span key={i} className="w-8 text-center">{t.month}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right: Circular SLA Compliance Guages */}
        <div className="bg-white border border-[#edebe9] rounded p-6 flex flex-col justify-between space-y-6 shadow-sm">
          <div className="space-y-1.5 border-b border-[#edebe9] pb-4">
            <h4 className="font-semibold text-base text-[#323130]">Performance Benchmarks</h4>
            <p className="text-[11px] text-[#605e5c]">Live operational quality tracking compared against corporate SLA thresholds</p>
          </div>

          {/* SLA radial meter */}
          <div className="relative flex flex-col items-center justify-center py-4 space-y-3">
            {/* Custom SVG ring */}
            <div className="relative w-36 h-36">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="#f3f2f1"
                  strokeWidth="8"
                />
                {/* Dynamic colored SLA arc */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="transparent"
                  stroke="var(--color-primary)"
                  strokeWidth="8"
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * 96.8) / 100}
                  strokeLinecap="round"
                />
              </svg>
              {/* Inner absolute content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-bold text-[#323130]">96.8%</span>
                <span className="text-[8px] font-bold text-gray-500 uppercase tracking-widest mt-0.5">SLA MET</span>
              </div>
            </div>
            
            <p className="text-xs font-semibold text-center text-[#605e5c] max-w-[180px]">
              Average SLA response and dispatch resolution rate exceeded target bounds this month.
            </p>
          </div>

          {/* Quick status bullet legends */}
          <div className="space-y-2 border-t border-[#edebe9] pt-4 text-xs font-semibold text-[#605e5c]">
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[var(--color-primary)]" /> HR Portal Sync Rate</span>
              <span className="font-bold text-[#323130]">100.0%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> Power App Cloud SLA</span>
              <span className="font-bold text-[#323130]">99.9%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#107c10]" /> Auto-flow Resolution</span>
              <span className="font-bold text-[#323130]">94.2%</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
