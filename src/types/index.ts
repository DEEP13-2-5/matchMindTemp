export interface Document {
  id: string;
  name: string;
  type: string;
  status: 'pending' | 'verified' | 'rejected';
  uploadDate: string;
  fileSize: string;
}

export interface Scheme {
  id: string;
  name: string;
  description: string;
  eligibility: string;
  benefits: string;
  status: 'eligible' | 'applied' | 'approved' | 'not_eligible';
  deadline?: string;
}

export interface Asset {
  id: string;
  type: string;
  area: string;
  location: string;
  coordinates: [number, number];
  status: string;
}

export interface Notification {
  id: string;
  type: 'scheme' | 'document' | 'general';
  title: string;
  message: string;
  date: string;
  read: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  userType: 'patta_holder' | 'government_official' | 'ngo';
  location: string;
  documents: Document[];
}

export interface AIQuery {
  id: string;
  query: string;
  response: string;
  timestamp: string;
  type: 'scheme_recommendation' | 'document_analysis' | 'general_query';
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  category: 'eligibility' | 'optimization' | 'compliance' | 'opportunity';
  priority: 'high' | 'medium' | 'low';
  actionable: boolean;
}