import React, { lazy } from 'react';
import { roles } from '../constants/roles';
import { Navigate } from 'react-router-dom';

// Since we are strictly forbidden from creating business pages, 
// we will export simple mock components to satisfy the router build.
const MockPage = ({ title }) => (
  <div style={{ padding: '24px' }}>
    <h2>{title} Placeholder</h2>
    <p>This page will be implemented in a future phase.</p>
  </div>
);

// --- LAZY LOADED PUBLIC ROUTES ---
const Login = lazy(() => import('../features/auth/pages/Login'));
const Register = lazy(() => import('../features/auth/pages/Register'));
const NotFound = lazy(() => import('../pages/error/NotFound'));
const ForgotPassword = lazy(() => import('../features/auth/pages/ForgotPassword'));
const VerifyOTP = lazy(() => import('../features/auth/pages/VerifyOTP'));
const ResetPassword = lazy(() => import('../features/auth/pages/ResetPassword'));

export const publicRoutes = [
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  { path: '/forgot-password', element: <ForgotPassword /> },
  { path: '/verify-otp', element: <VerifyOTP /> },
  { path: '/reset-password', element: <ResetPassword /> },
  { path: '*', element: <NotFound /> }
];

// --- LAZY LOADED PROTECTED ROUTES ---
const Dashboard = lazy(() => import('../features/dashboard/pages/Dashboard'));
const ContactsList = lazy(() => import('../features/contacts/pages/ContactsList'));
const ContactDetails = lazy(() => import('../features/contacts/pages/ContactDetails'));
const CampaignsList = lazy(() => import('../features/campaigns/pages/CampaignsList'));
const CreateCampaignWizard = lazy(() => import('../features/campaigns/pages/CreateCampaignWizard'));
const CampaignDetails = lazy(() => import('../features/campaigns/pages/CampaignDetails'));

const AIEmailWriter = lazy(() => import('../features/ai/emailWriter/pages/AIEmailWriter'));
const InboxPredictor = lazy(() => import('../features/ai/inboxPredictor/pages/InboxPredictor'));
const CampaignOptimizationWorkspace = lazy(() => import('../features/ai/campaignOptimization/pages/CampaignOptimizationWorkspace'));
const AutoReplyWorkspace = lazy(() => import('../features/ai/autoReply/pages/AutoReplyWorkspace'));
const WarmupWorkspace = lazy(() => import('../features/ai/warmup/pages/WarmupWorkspace'));
const BounceWorkspace = lazy(() => import('../features/ai/bounceAnalysis/pages/BounceWorkspace'));
const SmtpWorkspace = lazy(() => import('../features/ai/smtpHealth/pages/SmtpWorkspace'));
const ComplianceWorkspace = lazy(() => import('../features/ai/compliance/pages/ComplianceWorkspace'));
const LeadScoringWorkspace = lazy(() => import('../features/ai/leadScoring/pages/LeadScoringWorkspace'));
const CampaignBuilderWorkspace = lazy(() => import('../features/ai/campaignBuilder/pages/CampaignBuilderWorkspace'));
const EnterpriseCopilotWorkspace = lazy(() => import('../features/ai/chatAssistant/pages/EnterpriseCopilotWorkspace'));
const ValidationWorkspace = lazy(() => import('../features/ai/emailValidation/pages/ValidationWorkspace'));
const PersonalizationWorkspace = lazy(() => import('../features/ai/personalization/pages/PersonalizationWorkspace'));
const SegmentationWorkspace = lazy(() => import('../features/ai/segmentation/pages/SegmentationWorkspace'));
const ReputationWorkspace = lazy(() => import('../features/ai/reputation/pages/ReputationWorkspace'));
const ExecutiveWorkspace = lazy(() => import('../features/ai/executiveAnalytics/pages/ExecutiveWorkspace'));
const TemplatesGallery = lazy(() => import('../features/templates/pages/TemplatesGallery'));
const TemplateEditor = lazy(() => import('../features/templates/pages/TemplateEditor'));
const AutomationsList = lazy(() => import('../features/automations/pages/AutomationsList'));
const AutomationTemplates = lazy(() => import('../features/automations/pages/AutomationTemplates'));
const AutomationBuilder = lazy(() => import('../features/automations/pages/AutomationBuilder'));
const AnalyticsDashboard = lazy(() => import('../features/analytics/pages/AnalyticsDashboard'));
const ReportsDashboard = lazy(() => import('../features/reports/pages/ReportsDashboard'));
const ScheduledReports = lazy(() => import('../features/reports/pages/ScheduledReports'));
const ReportBuilder = lazy(() => import('../features/reports/pages/ReportBuilder'));
const SmtpDashboard = lazy(() => import('../features/smtp/pages/SmtpDashboard'));
const ProvidersList = lazy(() => import('../features/smtp/pages/ProvidersList'));
const ProviderForm = lazy(() => import('../features/smtp/pages/ProviderForm'));
const SendingDomains = lazy(() => import('../features/smtp/pages/SendingDomains'));
const EmailLogs = lazy(() => import('../features/smtp/pages/EmailLogs'));

const AdminDashboard = lazy(() => import('../features/admin/pages/AdminDashboard'));
const UserManagement = lazy(() => import('../features/admin/pages/UserManagement'));
const TeamManagement = lazy(() => import('../features/admin/pages/TeamManagement'));
const RoleManagement = lazy(() => import('../features/admin/pages/RoleManagement'));
const Invitations = lazy(() => import('../features/admin/pages/Invitations'));
const ActivityLogs = lazy(() => import('../features/admin/pages/ActivityLogs'));

const SettingsLayout = lazy(() => import('../features/settings/components/SettingsLayout'));
const GeneralSettings = lazy(() => import('../features/settings/pages/GeneralSettings'));
const UserPreferences = lazy(() => import('../features/settings/pages/UserPreferences'));
const EmailSettings = lazy(() => import('../features/settings/pages/EmailSettings'));
const AISettings = lazy(() => import('../features/settings/pages/AISettings'));
const NotificationSettings = lazy(() => import('../features/settings/pages/NotificationSettings'));
const SecuritySettings = lazy(() => import('../features/settings/pages/SecuritySettings'));
const IntegrationSettings = lazy(() => import('../features/settings/pages/IntegrationSettings'));
const BillingSettings = lazy(() => import('../features/settings/pages/BillingSettings'));
const AuditSettings = lazy(() => import('../features/settings/pages/AuditSettings'));
const BackupSettings = lazy(() => import('../features/settings/pages/BackupSettings'));

const ProfileWorkspace = lazy(() => import('../features/profile/pages/ProfileWorkspace'));
const NotificationsPage = lazy(() => import('../features/notifications/pages/NotificationsPage'));
const SubjectOptimizer = lazy(() => import('../features/ai/subjectOptimizer/pages/SubjectOptimizer'));
const SpamAnalyzer = lazy(() => import('../features/ai/spamAnalyzer/pages/SpamAnalyzer'));

export const protectedRoutes = [
  { path: '/dashboard', element: <Dashboard />, roles: [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE, roles.SUPPORT_AGENT] },
  { path: '/contacts', element: <ContactsList />, roles: [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE] },
  { path: '/contacts/:id', element: <ContactDetails />, roles: [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE] },
  { path: '/campaigns', element: <CampaignsList />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/campaigns/create', element: <CreateCampaignWizard />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/campaigns/:id', element: <CampaignDetails />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/templates', element: <TemplatesGallery />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/templates/create', element: <TemplateEditor />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/templates/:id/edit', element: <TemplateEditor />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/automations', element: <AutomationsList />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/automations/templates', element: <AutomationTemplates />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/automations/create', element: <AutomationBuilder />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/automations/:id/edit', element: <AutomationBuilder />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/ai/email-writer', element: <AIEmailWriter />, roles: [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE] },
  { path: '/ai/subject-optimizer', element: <SubjectOptimizer />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/ai/inbox-predictor', element: <InboxPredictor />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/ai/campaign-optimization', element: <CampaignOptimizationWorkspace />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/ai/auto-reply', element: <AutoReplyWorkspace />, roles: [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE] },
  { path: '/ai/warmup', element: <WarmupWorkspace />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/ai/bounce-analysis', element: <BounceWorkspace />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/ai/smtp-health', element: <SmtpWorkspace />, roles: [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE, roles.SUPPORT_AGENT] },
  { path: '/ai/compliance', element: <ComplianceWorkspace />, roles: [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE, roles.SUPPORT_AGENT] },
  { path: '/ai/lead-scoring', element: <LeadScoringWorkspace />, roles: [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE, roles.SUPPORT_AGENT] },
  { path: '/ai/campaign-builder', element: <CampaignBuilderWorkspace />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/ai/copilot', element: <EnterpriseCopilotWorkspace />, roles: [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE] },
  { path: '/ai/email-validation', element: <ValidationWorkspace />, roles: [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE] },
  { path: '/ai/personalization', element: <PersonalizationWorkspace />, roles: [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE] },
  { path: '/ai/segmentation', element: <SegmentationWorkspace />, roles: [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE] },
  { path: '/ai/spam-analyzer', element: <SpamAnalyzer />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/ai/reputation', element: <ReputationWorkspace />, roles: [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE] },
  { path: '/ai/executive', element: <ExecutiveWorkspace />, roles: [roles.ADMIN] },
  { path: '/analytics', element: <AnalyticsDashboard />, roles: [roles.ADMIN] }, // Strict admin only
  { path: '/reports', element: <ReportsDashboard />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/reports/scheduled', element: <ScheduledReports />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/reports/build', element: <ReportBuilder />, roles: [roles.ADMIN, roles.MARKETING_MANAGER] },
  { path: '/smtp', element: <SmtpDashboard />, roles: [roles.ADMIN] }, // Strict admin only
  { path: '/smtp/providers', element: <ProvidersList />, roles: [roles.ADMIN] },
  { path: '/smtp/providers/new', element: <ProviderForm />, roles: [roles.ADMIN] },
  { path: '/smtp/domains', element: <SendingDomains />, roles: [roles.ADMIN] },
  { path: '/smtp/logs', element: <EmailLogs />, roles: [roles.ADMIN] },
  
  // Admin Workspace (IAM)
  { path: '/admin', element: <AdminDashboard />, roles: [roles.ADMIN] },
  { path: '/admin/users', element: <UserManagement />, roles: [roles.ADMIN] },
  { path: '/admin/teams', element: <TeamManagement />, roles: [roles.ADMIN] },
  { path: '/admin/roles', element: <RoleManagement />, roles: [roles.ADMIN] },
  { path: '/admin/invitations', element: <Invitations />, roles: [roles.ADMIN] },
  { path: '/admin/logs', element: <ActivityLogs />, roles: [roles.ADMIN] },

  // Settings Workspace
  { 
    path: '/settings', 
    element: <SettingsLayout />, 
    roles: [roles.ADMIN, roles.MARKETING_MANAGER],
    children: [
      { path: '', element: <Navigate to="/settings/general" replace /> },
      { path: 'general', element: <GeneralSettings /> },
      { path: 'preferences', element: <UserPreferences /> },
      { path: 'email', element: <EmailSettings /> },
      { path: 'ai', element: <AISettings /> },
      { path: 'notifications', element: <NotificationSettings /> },
      { path: 'security', element: <SecuritySettings /> },
      { path: 'integrations', element: <IntegrationSettings /> },
      { path: 'billing', element: <BillingSettings /> },
      { path: 'audit', element: <AuditSettings /> },
      { path: 'backup', element: <BackupSettings /> }
    ]
  },

  { path: '/profile', element: <ProfileWorkspace />, roles: [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE, roles.SUPPORT_AGENT] },
  { path: '/notifications', element: <NotificationsPage />, roles: [roles.ADMIN, roles.MARKETING_MANAGER, roles.SALES_EXECUTIVE, roles.SUPPORT_AGENT] },
];

