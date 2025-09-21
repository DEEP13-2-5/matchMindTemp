import { useState } from 'react';
import type { Document, Scheme, Asset, Notification, UserProfile } from '../types';

export function useData() {
  const [documents, setDocuments] = useState<Document[]>([
    {
      id: 'doc1',
      name: 'Community Forest Right Certificate.pdf',
      type: 'application/pdf',
      status: 'verified',
      uploadDate: '2024-01-15',
      fileSize: '2.3 MB'
    },
    {
      id: 'doc2',
      name: 'Individual Land Title.pdf',
      type: 'application/pdf',
      status: 'pending',
      uploadDate: '2024-01-18',
      fileSize: '1.8 MB'
    },
    {
      id: 'doc3',
      name: 'Habitat Rights Documentation.docx',
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      status: 'rejected',
      uploadDate: '2024-01-10',
      fileSize: '956 KB'
    }
  ]);

  const [schemes] = useState<Scheme[]>([
    {
      id: 'scheme1',
      name: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
      description: 'Financial support of ₹6,000 per year to small and marginal farmers in three equal installments.',
      eligibility: 'Small and marginal farmers with cultivable land up to 2 hectares',
      benefits: '₹6,000 per year in three installments',
      status: 'eligible',
      deadline: '2024-03-31'
    },
    {
      id: 'scheme2',
      name: 'Jal Jeevan Mission',
      description: 'Providing safe and adequate drinking water through individual household tap connections.',
      eligibility: 'Rural households without piped water supply',
      benefits: 'Free household tap water connection and regular water supply',
      status: 'applied'
    },
    {
      id: 'scheme3',
      name: 'MGNREGA (Mahatma Gandhi National Rural Employment Guarantee Act)',
      description: 'Guaranteed 100 days of wage employment in rural areas for adult members.',
      eligibility: 'Adult members of rural households willing to do unskilled manual work',
      benefits: '100 days guaranteed employment with minimum wages',
      status: 'approved'
    },
    {
      id: 'scheme4',
      name: 'Forest Rights Act Implementation',
      description: 'Recognition and vesting of forest rights in forest dwelling communities.',
      eligibility: 'Forest dwelling Scheduled Tribes and traditional forest dwellers',
      benefits: 'Legal recognition of forest land and resource rights',
      status: 'eligible'
    },
    {
      id: 'scheme5',
      name: 'Skill Development Program',
      description: 'Training programs for developing livelihood skills in rural communities.',
      eligibility: 'Youth aged 18-45 from rural areas',
      benefits: 'Free skill training and job placement assistance',
      status: 'not_eligible'
    }
  ]);

  const [assets] = useState<Asset[]>([
    {
      id: 'asset1',
      type: 'forest',
      area: '2.5 hectares',
      location: 'Banswara District Community Forest',
      coordinates: [74.4421, 23.5411],
      status: 'verified'
    },
    {
      id: 'asset2',
      type: 'agricultural',
      area: '1.8 hectares',
      location: 'Agricultural Land Plot A-142',
      coordinates: [74.4521, 23.5311],
      status: 'pending'
    },
    {
      id: 'asset3',
      type: 'residential',
      area: '0.2 hectares',
      location: 'Residential Settlement Area',
      coordinates: [74.4321, 23.5511],
      status: 'verified'
    },
    {
      id: 'asset4',
      type: 'water_body',
      area: '0.5 hectares',
      location: 'Community Water Reservoir',
      coordinates: [74.4621, 23.5211],
      status: 'verified'
    }
  ]);

  const [notifications] = useState<Notification[]>([
    {
      id: 'notif1',
      type: 'scheme',
      title: 'New PM-KISAN Application Window Open',
      message: 'You are eligible for PM-KISAN scheme. Application deadline is March 31, 2024.',
      date: '2024-01-20',
      read: false
    },
    {
      id: 'notif2',
      type: 'document',
      title: 'Document Verification Complete',
      message: 'Your Community Forest Right Certificate has been verified successfully.',
      date: '2024-01-19',
      read: false
    },
    {
      id: 'notif3',
      type: 'general',
      title: 'System Maintenance Scheduled',
      message: 'MatchMitra will undergo maintenance on January 25, 2024 from 2-4 AM.',
      date: '2024-01-18',
      read: true
    }
  ]);

  const [profile, setProfile] = useState<UserProfile>({
    name: 'Ramesh Kumar Meena',
    email: 'ramesh.meena@email.com',
    phone: '+91 98765 43210',
    userType: 'patta_holder',
    location: 'Banswara District, Rajasthan',
    documents: documents
  });

  return {
    documents,
    setDocuments,
    schemes,
    assets,
    notifications,
    profile,
    setProfile
  };
}