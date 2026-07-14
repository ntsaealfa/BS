import { useState } from 'react';
import { HelpCircle, Search, Plus, CheckCircle, Clock, User, AlertOctagon, Trash, ShieldAlert, ArrowRight } from 'lucide-react';
import { Ticket } from '../types';

interface SupportViewProps {
  tickets: Ticket[];
  onOpenNewSupport: () => void;
  onUpdateTicketStatus: (id: string, status: Ticket['status']) => void;
  onDeleteTicket?: (id: string) => void;
}

export default function SupportView({
  tickets,
  onOpenNewSupport,
  onUpdateTicketStatus,
  onDeleteTicket
}: SupportViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Open' | 'In Progress' | 'Resolved'>('All');
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(tickets[0]?.id || null);

  const selectedTicket = tickets.find(t => t.id === selectedTicketId) || tickets[0];

  // Filtering
  const filteredTickets = tickets.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.requester.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          t.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getPriorityBadge = (priority: Ticket['priority']) => {
    switch (priority) {
      case 'Critical':
        return 'text-red-700 bg-red-100 border border-red-200 animate-pulse';
      case 'High':
        return 'text-amber-700 bg-amber-100 border border-amber-200';
      case 'Medium':
        return 'text-blue-700 bg-blue-100 border border-blue-200';
      case 'Low':
        return 'text-gray-700 bg-gray-100 border border-gray-200';
    }
  };

  const getStatusIcon = (status: Ticket['status']) => {
    switch (status) {
      case 'Open':
        return <ShieldAlert className="w-4 h-4 text-red-500" />;
      case 'In Progress':
        return <Clock className="w-4 h-4 text-amber-500 animate-spin" />;
      case 'Resolved':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header and trigger */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-semibold text-2xl text-[#323130]">Solutions Helpdesk Portal</h2>
          <p className="text-xs text-[#605e5c]">View unresolved software bugs, dispatch Power Platform technicians, and review status logs</p>
        </div>
        <button
          onClick={onOpenNewSupport}
          className="bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] text-white px-4 py-2 rounded text-xs font-semibold flex items-center gap-2 shadow-sm transition-all active:scale-95 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Dispatch Ticket
        </button>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="bg-white p-4 rounded border border-[#edebe9] flex flex-col md:flex-row gap-4 justify-between items-center">
        {/* Status Tab buttons */}
        <div className="flex gap-1.5 w-full md:w-auto">
          {(['All', 'Open', 'In Progress', 'Resolved'] as const).map(st => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-all cursor-pointer ${
                statusFilter === st
                  ? 'bg-[var(--color-primary)] text-white'
                  : 'bg-white text-[#605e5c] hover:bg-[#f3f2f1] border border-[#edebe9]'
              }`}
            >
              {st === 'All' ? 'All Tickets' : st}
            </button>
          ))}
        </div>

        {/* Search bar */}
        <div className="relative w-full md:w-82">
          <input
            type="text"
            placeholder="Search tickets, requesters, description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-[#edebe9] rounded py-1.5 pl-3 pr-10 text-xs focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)] text-[#323130] placeholder-[#605e5c]"
          />
          <Search className="absolute right-3 top-2.5 w-4 h-4 text-[#605e5c]" />
        </div>
      </div>

      {/* Main Split Layout: Tickets index on left, active details on right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left List Pane */}
        <div className="lg:col-span-1.5 space-y-3 max-h-[550px] overflow-y-auto pr-1">
          {filteredTickets.length === 0 ? (
            <div className="bg-white p-12 text-center rounded border border-[#edebe9] text-xs text-[#605e5c]">
              No helpdesk tickets match this status filter. Excellent job!
            </div>
          ) : (
            filteredTickets.map(ticket => (
              <div
                key={ticket.id}
                onClick={() => setSelectedTicketId(ticket.id)}
                className={`p-4 bg-white rounded border transition-all cursor-pointer text-left flex justify-between items-center gap-3 ${
                  selectedTicketId === ticket.id 
                    ? 'border-[var(--color-primary)] ring-1 ring-[var(--color-primary)] shadow-sm bg-[var(--color-primary)]/5' 
                    : 'border-[#edebe9] hover:border-gray-400'
                }`}
              >
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-[#605e5c] font-mono">{ticket.id} · {ticket.category}</span>
                    <span className={`px-1.5 py-0.5 text-[9px] font-semibold rounded uppercase ${getPriorityBadge(ticket.priority)}`}>
                      {ticket.priority}
                    </span>
                  </div>
                  <h4 className="font-semibold text-xs sm:text-sm text-[#323130] truncate">{ticket.title}</h4>
                  <div className="flex items-center gap-2 text-[10px] text-[#605e5c]">
                    <User className="w-3 h-3 text-[var(--color-primary)]" />
                    <span>Requester: {ticket.requester}</span>
                    <span>•</span>
                    <span>{ticket.dateCreated}</span>
                  </div>
                </div>
                <div className="shrink-0">
                  {getStatusIcon(ticket.status)}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right Detail Pane */}
        <div className="lg:col-span-1.5 bg-white border border-[#edebe9] rounded p-6 shadow-sm flex flex-col justify-between min-h-[400px]">
          {selectedTicket ? (
            <div className="space-y-6 flex-1 flex flex-col justify-between animate-in fade-in duration-200">
              
              <div className="space-y-4">
                {/* ID and Action status */}
                <div className="flex justify-between items-start border-b border-[#edebe9] pb-4">
                  <div>
                    <span className="text-[10px] font-bold text-[var(--color-primary)] uppercase tracking-widest">{selectedTicket.category} Support</span>
                    <h3 className="font-semibold text-base text-[#323130] mt-1 leading-snug">{selectedTicket.title}</h3>
                    <div className="flex gap-2 items-center text-xs text-[#605e5c] mt-2">
                      <span className="font-mono">{selectedTicket.id}</span>
                      <span>•</span>
                      <span>Filed on {selectedTicket.dateCreated}</span>
                      <span>•</span>
                      <span className="font-semibold text-[#323130]">By {selectedTicket.requester}</span>
                    </div>
                  </div>
                  
                  {/* Delete button (optional helper) */}
                  {onDeleteTicket && (
                    <button 
                      onClick={() => {
                        onDeleteTicket(selectedTicket.id);
                        setSelectedTicketId(tickets.find(t => t.id !== selectedTicket.id)?.id || null);
                      }}
                      className="p-1.5 bg-red-50 hover:bg-red-100 text-[#ba1a1a] rounded transition-colors ml-2 cursor-pointer"
                      title="Dismiss ticket"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Status indicator row */}
                <div className="flex flex-wrap gap-4 items-center bg-[#f3f2f1]/40 p-3 rounded border border-[#edebe9] text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-500">Current Status:</span>
                    <span className="font-semibold text-[#323130] flex items-center gap-1">
                      {getStatusIcon(selectedTicket.status)} {selectedTicket.status}
                    </span>
                  </div>
                  <div className="hidden sm:block text-[#edebe9]">|</div>
                  <div>
                    <span className="text-gray-500">Ticket Priority: </span>
                    <span className={`px-2 py-0.5 text-[9px] font-semibold rounded border uppercase ${getPriorityBadge(selectedTicket.priority)}`}>
                      {selectedTicket.priority}
                    </span>
                  </div>
                </div>

                {/* Problem details */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-[#323130] uppercase tracking-wider flex items-center gap-2">
                    <AlertOctagon className="w-4 h-4 text-[#ba1a1a]" /> Error & Diagnostics Report
                  </h4>
                  <div className="bg-white p-4 rounded border border-[#edebe9] text-xs text-[#605e5c] leading-relaxed max-h-60 overflow-y-auto">
                    {selectedTicket.description}
                  </div>
                </div>
              </div>

              {/* Action buttons to advance status */}
              <div className="pt-4 border-t border-[#edebe9] mt-6 space-y-2.5">
                <span className="text-[10px] font-bold text-[#605e5c] uppercase block">Update Status Resolution</span>
                <div className="grid grid-cols-3 gap-2">
                  {(['Open', 'In Progress', 'Resolved'] as const).map(st => (
                    <button
                      key={st}
                      onClick={() => onUpdateTicketStatus(selectedTicket.id, st)}
                      className={`py-2 rounded text-xs font-semibold border transition-all cursor-pointer ${
                        selectedTicket.status === st
                          ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] shadow-sm'
                          : 'bg-white border-[#edebe9] text-[#605e5c] hover:bg-[#f3f2f1]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-center text-gray-400 space-y-2">
              <HelpCircle className="w-8 h-8 text-gray-300" />
              <p className="text-xs font-semibold">Select a Support Ticket</p>
              <p className="text-[10px] max-w-[200px]">Click any reported issue to verify active developer logs, assign severity weights, or complete resolutions.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
