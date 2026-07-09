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
  Bot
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
      { title: 'Email Writer', path: '/ai/email-writer', icon: Bot },
      { title: 'Subject Optimizer', path: '/ai/subject-optimizer', icon: Bot },
      { title: 'Spam Analyzer', path: '/ai/spam-analyzer', icon: Bot },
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
