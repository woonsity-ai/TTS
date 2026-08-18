export type Role = 'OWNER' | 'ADMIN' | 'MANAGER' | 'AGENT' | 'VIEWER';
export type Permission =
  | 'billing.manage'
  | 'integrations.manage'
  | 'team.manage'
  | 'conversations.read'
  | 'conversations.write'
  | 'customers.manage'
  | 'analytics.read'
  | 'automations.manage'
  | 'campaigns.manage'
  | 'settings.manage';

export const permissionMatrix: Record<Role, Permission[]> = {
  OWNER: ['billing.manage', 'integrations.manage', 'team.manage', 'conversations.read', 'conversations.write', 'customers.manage', 'analytics.read', 'automations.manage', 'campaigns.manage', 'settings.manage'],
  ADMIN: ['integrations.manage', 'team.manage', 'conversations.read', 'conversations.write', 'customers.manage', 'analytics.read', 'automations.manage', 'campaigns.manage', 'settings.manage'],
  MANAGER: ['conversations.read', 'conversations.write', 'customers.manage', 'analytics.read', 'automations.manage', 'campaigns.manage'],
  AGENT: ['conversations.read', 'conversations.write', 'customers.manage'],
  VIEWER: ['conversations.read', 'analytics.read'],
};

export function hasPermission(role: Role, permission: Permission): boolean {
  return permissionMatrix[role].includes(permission);
}
