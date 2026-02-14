import type { Lead, LeadStatus, Note, LeadStats } from '@/types';

const LEADS_STORAGE_KEY = 'crm_leads';

// Sample initial data
const sampleLeads: Lead[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@techcorp.com',
    phone: '+1 (555) 123-4567',
    company: 'TechCorp Inc.',
    source: 'Website Contact Form',
    status: 'new',
    notes: [],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.j@innovatetech.io',
    phone: '+1 (555) 987-6543',
    company: 'InnovateTech',
    source: 'LinkedIn',
    status: 'contacted',
    notes: [
      {
        id: 'n1',
        content: 'Initial contact made. Interested in our premium plan.',
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        createdBy: 'Admin User'
      }
    ],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '3',
    name: 'Michael Chen',
    email: 'm.chen@startupxyz.com',
    phone: '+1 (555) 456-7890',
    company: 'StartupXYZ',
    source: 'Referral',
    status: 'converted',
    notes: [
      {
        id: 'n2',
        content: 'Had a great demo session. Very interested.',
        createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        createdBy: 'Admin User'
      },
      {
        id: 'n3',
        content: 'Signed up for the enterprise plan!',
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        createdBy: 'Admin User'
      }
    ],
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily.davis@globalbiz.net',
    phone: '+1 (555) 234-5678',
    company: 'GlobalBiz Solutions',
    source: 'Google Ads',
    status: 'lost',
    notes: [
      {
        id: 'n4',
        content: 'Budget constraints. Will revisit next quarter.',
        createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        createdBy: 'Admin User'
      }
    ],
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '5',
    name: 'Robert Wilson',
    email: 'r.wilson@digitalflow.co',
    phone: '+1 (555) 876-5432',
    company: 'DigitalFlow',
    source: 'Website Contact Form',
    status: 'new',
    notes: [],
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const leadService = {
  getAllLeads: (): Lead[] => {
    const leadsStr = localStorage.getItem(LEADS_STORAGE_KEY);
    if (!leadsStr) {
      // Initialize with sample data
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(sampleLeads));
      return sampleLeads;
    }
    return JSON.parse(leadsStr);
  },

  getLeadById: (id: string): Lead | null => {
    const leads = leadService.getAllLeads();
    return leads.find(lead => lead.id === id) || null;
  },

  createLead: (leadData: Omit<Lead, 'id' | 'createdAt' | 'updatedAt' | 'notes'>): Lead => {
    const leads = leadService.getAllLeads();
    const newLead: Lead = {
      ...leadData,
      id: Date.now().toString(),
      notes: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    leads.push(newLead);
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
    return newLead;
  },

  updateLead: (id: string, updates: Partial<Lead>): Lead | null => {
    const leads = leadService.getAllLeads();
    const index = leads.findIndex(lead => lead.id === id);
    if (index === -1) return null;
    
    leads[index] = {
      ...leads[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
    return leads[index];
  },

  updateLeadStatus: (id: string, status: LeadStatus): Lead | null => {
    return leadService.updateLead(id, { status });
  },

  deleteLead: (id: string): boolean => {
    const leads = leadService.getAllLeads();
    const filteredLeads = leads.filter(lead => lead.id !== id);
    if (filteredLeads.length === leads.length) return false;
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(filteredLeads));
    return true;
  },

  addNote: (leadId: string, content: string, createdBy: string): Lead | null => {
    const leads = leadService.getAllLeads();
    const index = leads.findIndex(lead => lead.id === leadId);
    if (index === -1) return null;
    
    const newNote: Note = {
      id: Date.now().toString(),
      content,
      createdAt: new Date().toISOString(),
      createdBy
    };
    
    leads[index].notes.push(newNote);
    leads[index].updatedAt = new Date().toISOString();
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
    return leads[index];
  },

  searchLeads: (query: string): Lead[] => {
    const leads = leadService.getAllLeads();
    const lowerQuery = query.toLowerCase();
    return leads.filter(lead =>
      lead.name.toLowerCase().includes(lowerQuery) ||
      lead.email.toLowerCase().includes(lowerQuery) ||
      lead.company?.toLowerCase().includes(lowerQuery) ||
      lead.source.toLowerCase().includes(lowerQuery)
    );
  },

  filterByStatus: (status: LeadStatus | 'all'): Lead[] => {
    const leads = leadService.getAllLeads();
    if (status === 'all') return leads;
    return leads.filter(lead => lead.status === status);
  },

  getStats: (): LeadStats => {
    const leads = leadService.getAllLeads();
    const total = leads.length;
    const newLeads = leads.filter(l => l.status === 'new').length;
    const contacted = leads.filter(l => l.status === 'contacted').length;
    const converted = leads.filter(l => l.status === 'converted').length;
    const lost = leads.filter(l => l.status === 'lost').length;
    const conversionRate = total > 0 ? Math.round((converted / total) * 100) : 0;
    
    return {
      total,
      new: newLeads,
      contacted,
      converted,
      lost,
      conversionRate
    };
  }
};
