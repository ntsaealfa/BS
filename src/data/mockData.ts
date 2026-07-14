import { Project, Ticket, SOP, Update } from '../types';

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'PRJ-001',
    name: 'HR Automation Flow',
    status: 'In Progress',
    owner: 'A. Mueller',
    ownerInitials: 'AM',
    description: 'Automating the HR onboarding process by connecting employee rosters with Active Directory and training setups using Power Automate and custom flows.',
    progress: 65,
    department: 'Human Resources',
    dateCreated: '2026-05-10',
    priority: 'High'
  },
  {
    id: 'PRJ-002',
    name: 'Finance Reporting Hub',
    status: 'Completed',
    owner: 'J. Doe',
    ownerInitials: 'JD',
    description: 'A consolidated visual platform built using Power BI and custom SQL databases for secure, instant generation of monthly finance ledgers.',
    progress: 100,
    department: 'Finance',
    dateCreated: '2026-03-15',
    priority: 'High'
  },
  {
    id: 'PRJ-003',
    name: 'Asset Tracking Pro',
    status: 'In Progress',
    owner: 'S. Khan',
    ownerInitials: 'SK',
    description: 'A robust low-code canvas app for warehouse personnel to scan, inventory, and track physical IT hardware assets in real time.',
    progress: 42,
    department: 'Operations',
    dateCreated: '2026-06-01',
    priority: 'Medium'
  },
  {
    id: 'PRJ-004',
    name: 'Customer Support Bot v2',
    status: 'Planning',
    owner: 'R. Chen',
    ownerInitials: 'RC',
    description: 'Leveraging Gemini and custom Copilot prompts to resolve frequent billing inquiries before dispatching tickets to manual queues.',
    progress: 15,
    department: 'IT Support',
    dateCreated: '2026-07-01',
    priority: 'Medium'
  },
  {
    id: 'PRJ-005',
    name: 'Vendor Contracts Reviewer',
    status: 'On Hold',
    owner: 'M. Larson',
    ownerInitials: 'ML',
    description: 'AI model designed to review PDF contract attachments, flag out-of-compliance liability clauses, and alert legal teams.',
    progress: 80,
    department: 'Legal',
    dateCreated: '2026-04-12',
    priority: 'Low'
  },
  {
    id: 'PRJ-006',
    name: 'Supply Chain Analytics Portal',
    status: 'Completed',
    owner: 'J. Doe',
    ownerInitials: 'JD',
    description: 'Interactive analytics dashboard linking internal vendor shipping databases with third-party logistics APIs to calculate ETA predictions.',
    progress: 100,
    department: 'Operations',
    dateCreated: '2026-01-20',
    priority: 'High'
  }
];

export const INITIAL_TICKETS: Ticket[] = [
  {
    id: 'TKT-101',
    title: 'Flow failing on item approval',
    category: 'Power Automate',
    status: 'Open',
    priority: 'Critical',
    requester: 'Emily Davis',
    dateCreated: '2026-07-13',
    description: 'The HR onboarding approval flow is throwing 502 Bad Gateway when sending email triggers to department heads. Critical blocking issue.'
  },
  {
    id: 'TKT-102',
    title: 'Custom Canvas app loading times too slow',
    category: 'Power Apps',
    status: 'In Progress',
    priority: 'High',
    requester: 'Marcus Brody',
    dateCreated: '2026-07-12',
    description: 'Asset Tracking Pro is taking up to 15 seconds to load on mobile warehouse devices. Need to optimize database delegation queries.'
  },
  {
    id: 'TKT-103',
    title: 'Gemini custom prompt optimization',
    category: 'AI Hub',
    status: 'Open',
    priority: 'Medium',
    requester: 'Linda Perez',
    dateCreated: '2026-07-14',
    description: 'Our Copilot summaries are too verbose. We need to tweak the system prompt constraints to restrict output to a maximum of 3 bullet points.'
  },
  {
    id: 'TKT-104',
    title: 'Permissions issue on Finance Folder',
    category: 'SharePoint',
    status: 'Resolved',
    priority: 'Medium',
    requester: 'Albert Winston',
    dateCreated: '2026-07-10',
    description: 'The standard auditors group does not have access to read-only spreadsheets in the secondary folder hierarchy. Corrected permissions.'
  },
  {
    id: 'TKT-105',
    title: 'New user mailbox provisioning failure',
    category: 'IT',
    status: 'Resolved',
    priority: 'Low',
    requester: 'Amina Al-Masri',
    dateCreated: '2026-07-09',
    description: 'Automated script missed the license allotment trigger. Mailbox allocated manually and sync script revised.'
  }
];

export const INITIAL_SOPS: SOP[] = [
  {
    id: 'SOP-201',
    title: 'Standard Operating Procedures',
    category: 'Standard Operating Procedures',
    lastUpdated: '2026-06-20',
    author: 'Operations Quality Team',
    size: '1.2 MB',
    readCount: 142,
    description: 'Core organizational operating procedures guidelines covering compliance standards, folder organization, and governance requirements.',
    contentMarkdown: `# LBA Enterprise Standard Operating Procedures

## 1. Document Control & Intranet Governance
All documents published on the LBA Business Solutions Hub must pass through the Departmental Review Committee. Files must use strict naming conventions containing \`YYYYMMDD-ProjectName-vX.Y\`.

## 2. Power Platform Deployment Gateways
Before moving any Power App from individual Dev Environments to the Shared Enterprise Tenant:
- Perform double-delegation audits on database connector limits.
- Register application ownership with the LBA Solutions Office.
- Secure fallback approvals from legal for external data sharing connectors.

## 3. Storage and Backups Policy
All sensitive client ledgers must be stored in specialized SharePoint encrypted libraries. Personal OneDrive syncing is strictly prohibited for raw database models.
`
  },
  {
    id: 'SOP-202',
    title: 'User Training Guides',
    category: 'User Training Guides',
    lastUpdated: '2026-07-02',
    author: 'LBA Training Hub',
    size: '3.4 MB',
    readCount: 389,
    description: 'A comprehensive onboarding pack for managers using custom Power Automate approval processes and the team analytics center.',
    contentMarkdown: `# Executive Onboarding Guide: Approvals & Analytics

## Introduction
Welcome to your manager toolkit. This guide explains how to quickly respond to pending personnel approvals, hardware requisitions, and budget allocations.

## How to Approve via Microsoft Teams
When a team member submits a request:
1. You will receive an adaptive card notification inside your Microsoft Teams "Approvals" app.
2. Review the requested dates, justification, and attachment attachments.
3. Click **Approve** or **Reject** directly from the chat window, or add a custom comment.

## Reviewing Department Metrics
Navigate to the **Metrics** page on the LBA intranet to analyze:
- Cumulative pipeline budgets.
- Outstanding support ticket resolution intervals.
- App adoption statistics.
`
  },
  {
    id: 'SOP-203',
    title: 'Video Walkthroughs',
    category: 'Video Walkthroughs',
    lastUpdated: '2026-05-18',
    author: 'AI & Automate Office',
    size: '184 MB',
    readCount: 521,
    description: 'Interactive step-by-step video demonstration of customizing standard workflows and configuring our brand new AI Copilot summaries.',
    contentMarkdown: `# Video Guides: Customizing Workflows with AI Hub

This article provides the index and transcripts for the video walkthrough training modules.

## Module 1: Introduction to LBA Copilot
*Length: 12 minutes*
- Discover the capabilities of LBA AI Hub.
- Learn how to integrate the pre-trained LLM models into standard SharePoint lists.

## Module 2: Connecting PowerApps with Drizzle SQL
*Length: 18 minutes*
- Setting up the initial canvas app connectors.
- Writing optimized search queries.
`
  }
];

export const INITIAL_UPDATES: Update[] = [
  {
    id: 'UPD-301',
    category: 'System Alert',
    title: 'Platform Version 2.4 Live',
    snippet: 'Enhanced security features and Power BI embedded upgrades are now active across all hub modules.',
    description: 'We are thrilled to roll out Platform Version 2.4 to the entire LBA Solutions Hub. This release includes enterprise upgrades to our underlying data endpoints, boosting load speeds by 40% on low-bandwidth devices. Security is also improved with fine-grained column access permissions for both Power Apps and connected lists.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_T8lkKcWYSITmHhojxOm06ebFWocpMA3wuUQfZE14_g6mS70dIebBDKBH6SSSQXWubW6vjsI1OlALfW2PKi-xfB6H3Si2snLfLsaPCmMcgCiNWtew8Nr0-GYOPlJ0v_i2lV_5AByiDfrLEHcox0gxEMB8sLB37-KeDJqkgcvKYZTs5cHQRuLrrMOC-OTZ1twCdRoDgfzgcZdzZ80hUMH6lBI1zYn0qBWAaQ8LqQcJlhmYzb-SuhK-UNeDlamY5qUWbWmol3_mMb0',
    datePublished: '2026-07-13',
    author: 'Platform Architect Group'
  },
  {
    id: 'UPD-302',
    category: 'Success Story',
    title: 'Finance Bot Impact',
    snippet: 'How the new automated ledger reconciliation bot saved 40 manual hours per week for the Finance team.',
    description: 'Our automated Finance reconciliation bot built on the LBA AI Center has celebrated its first month of full deployment. By matching purchase orders with corporate accounts dynamically and cross-verifying tax invoices via OCR pipelines, the bot has cut down manual review effort from 52 hours per week to just 12 hours. This frees up our senior analysts to focus on capital planning.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBTNeX3K-Q3Zr3KfPt6Nyzbo-pvtW5irkM65TXJaVCUOkzxwocWEUvN-fWfoBHDnhoG3BS2aifgunuKM4ESCQhTYJauQbNSqF0xVndlaQXutlsU6xVfdRLEd_YZn41UY2nowKO50eTm3MvtnIXcW0bUXK3kbaPRWH97CqJXDGJlKulQcya7f-NlObdZE4mmCvT09o8EM-SccnqrI5rRDINX0JI4a49V1MjaOPsdx1htJfI01t8S024xqC3N8SUV-zaYtGbJ6mLo_QM',
    datePublished: '2026-07-10',
    author: 'Internal Comms'
  },
  {
    id: 'UPD-303',
    category: 'Announcement',
    title: 'AI Copilot Workshop Scheduled',
    snippet: 'Join the developer community on July 20th for a deep dive into building Custom Copilots.',
    description: 'Interested in configuring your own custom assistant prompts or automated workflows? Join our hands-on digital hackathon on July 20th from 10:00 AM to 3:00 PM. Expert solutions engineers from the AI Hub team will walk you through prompt guidelines, token safety, and connecting to custom workspace tables.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLaEBxm_ipTZLUaPxFGr34PHLHOCbwSY4Ia9r8SM-SqO8TJHr5d5evcoqPj1LbuRPil6YphssmCwCsL67XgcDF3oGUNWXtKVYe3lAl6TNRbsGbEBLMtqjkqqibliWtvVw7c34BcUl6JFUtyvCLAwVjvgh6-17XL2pnwQR-gJwLyM2VtXZ1vUppTJRC-cNFBSFz7OWE6blZt8PpQUV00pAOOa1CZemTlmS_vgHQScWUcvZGRLkW0vvbU260jjp6TAC52_W9lXVKXyc',
    datePublished: '2026-07-08',
    author: 'AI Hub Lead'
  }
];

export const PROFILE_AVATAR_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAihI3WvTPc2b1A-etegTzTc27_pE6VSkARaUc0uB9e9pU4Xr8GWKbdLRMky4rlJWilD25fZZKCxSgrrmUUjzPW74fMN90Duy1mGNYC52SahRKhrZ94HljTIHmVeCcyV8kT1GyLIswu6mzEoyVN5VTRw3_dMOCQ-EM4y_O0byM8O-LSq_-ElwAF66RTVtNMVK9tVAeI7nAf52hTPQ8jvI3TkoW6OJCxbIltvxFISwCCk2_CJPcDBjms5ewYii8gXyW45v0bDz28z6E';
export const HERO_BACKGROUND_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLaEBxm_ipTZLUaPxFGr34PHLHOCbwSY4Ia9r8SM-SqO8TJHr5d5evcoqPj1LbuRPil6YphssmCwCsL67XgcDF3oGUNWXtKVYe3lAl6TNRbsGbEBLMtqjkqqibliWtvVw7c34BcUl6JFUtyvCLAwVjvgh6-17XL2pnwQR-gJwLyM2VtXZ1vUppTJRC-cNFBSFz7OWE6blZt8PpQUV00pAOOa1CZemTlmS_vgHQScWUcvZGRLkW0vvbU260jjp6TAC52_W9lXVKXyc';
