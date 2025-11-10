export type AgentType =
  | 'discovery'
  | 'product'
  | 'instance'
  | 'order'
  | 'node'
  | 'customer'
  | 'service'
  | 'booking'
  | 'analytics'
  | 'admin';

export interface AgentConfig {
  id: AgentType;
  name: string;
  icon: string;
  description: string;
  scope: 'universal' | 'node' | 'customer' | 'admin';
  color: string;
}

export interface AgentMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  agentType: AgentType;
}

export interface AgentContext {
  userId?: string;
  nodeId?: string;
  role?: 'customer' | 'nodeowner' | 'admin';
  conversationId: string;
}
