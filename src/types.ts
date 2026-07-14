export interface Project {
  id: string;
  name: string;
  status: 'In Progress' | 'Completed' | 'Planning' | 'On Hold';
  owner: string;
  ownerInitials: string;
  description: string;
  progress: number; // 0 to 100
  department: string;
  dateCreated: string;
  priority: 'Low' | 'Medium' | 'High';
}

export interface Ticket {
  id: string;
  title: string;
  category: 'IT' | 'Power Apps' | 'Power Automate' | 'SharePoint' | 'AI Hub';
  status: 'Open' | 'In Progress' | 'Resolved';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  requester: string;
  dateCreated: string;
  description: string;
}

export interface SOP {
  id: string;
  title: string;
  category: 'Standard Operating Procedures' | 'User Training Guides' | 'Video Walkthroughs';
  lastUpdated: string;
  author: string;
  size: string;
  readCount: number;
  description: string;
  contentMarkdown?: string;
}

export interface Update {
  id: string;
  category: 'System Alert' | 'Success Story' | 'Announcement';
  title: string;
  snippet: string;
  description: string;
  image: string;
  datePublished: string;
  author: string;
}

export interface QuickLink {
  id: string;
  title: string;
  iconName: string;
  color: string;
  url?: string;
}
