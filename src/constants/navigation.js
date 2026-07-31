import { 
  LayoutDashboard, 
  Users, 
  Mail, 
  Layers, 
  BarChart, 
  FileText, 
  Server, 
  Bell, 
  Settings, 
  User, 
  Sparkles,
  Bot,
  MailCheck,
  UserCog,
  PieChart,
  Rocket,
  MessageSquare,
  Flame,
  ShieldAlert,
  Activity,
  FileCheck,
  Target,
  ShieldCheck,
  Workflow,
  Shield
} from 'lucide-react';

export const navigationConfig = [
  {
    title: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
    roles: ['ADMIN', 'USER']
  },
  {
    title: 'Audience',
    path: '/contacts',
    icon: Users,
    roles: ['ADMIN', 'USER']
  },
  {
    title: 'Campaigns',
    path: '/campaigns',
    icon: Mail,
    roles: ['ADMIN', 'USER']
  },
  {
    title: 'Templates',
    path: '/templates',
    icon: Layers,
    roles: ['ADMIN', 'USER']
  },
  {
    title: 'AI Suite',
    path: '/ai',
    icon: Sparkles,
    roles: ['ADMIN', 'USER'],
    isNested: true,
    children: [
      { title: 'Campaign Builder', path: '/ai/campaign-builder', icon: Workflow },
      { title: 'Enterprise Copilot', path: '/ai/copilot', icon: Bot },
      { title: 'Email Writer', path: '/ai/email-writer', icon: Bot },
      { title: 'Subject Optimizer', path: '/ai/subject-optimizer', icon: Bot },
      { title: 'Spam Analyzer', path: '/ai/spam-analyzer', icon: Bot },
      { title: 'Inbox Predictor', path: '/ai/inbox-predictor', icon: MailCheck },
      { title: 'Personalization', path: '/ai/personalization', icon: UserCog },
      { title: 'Segmentation', path: '/ai/segmentation', icon: PieChart },
      { title: 'Campaign Optimizer', path: '/ai/campaign-optimization', icon: Rocket },
      { title: 'Auto Reply', path: '/ai/auto-reply', icon: MessageSquare },
      { title: 'Warm-up Monitor', path: '/ai/warmup', icon: Flame },
      { title: 'Bounce Analysis', path: '/ai/bounce-analysis', icon: ShieldAlert },
      { title: 'SMTP Monitor', path: '/ai/smtp-health', icon: Activity },
      { title: 'Compliance AI', path: '/ai/compliance', icon: FileCheck },
      { title: 'Lead Scoring', path: '/ai/lead-scoring', icon: Target },
      { title: 'Email Validation', path: '/ai/email-validation', icon: ShieldCheck },
      { title: 'Brand Shield', path: '/ai/reputation', icon: Shield },
      { title: 'Executive Analytics', path: '/ai/executive', icon: BarChart },
    ]
  },
  {
    title: 'Analytics',
    path: '/analytics',
    icon: BarChart,
    roles: ['ADMIN']
  },
  {
    title: 'Reports',
    path: '/reports',
    icon: FileText,
    roles: ['ADMIN', 'USER']
  },
  {
    title: 'SMTP Servers',
    path: '/smtp',
    icon: Server,
    roles: ['ADMIN']
  }
];

export const bottomNavigationConfig = [
  {
    title: 'Notifications',
    path: '/notifications',
    icon: Bell,
    roles: ['ADMIN', 'USER']
  },
  {
    title: 'Settings',
    path: '/settings',
    icon: Settings,
    roles: ['ADMIN']
  },
  {
    title: 'Profile',
    path: '/profile',
    icon: User,
    roles: ['ADMIN', 'USER']
  }
];
