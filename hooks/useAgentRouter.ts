import { useRouter } from 'expo-router';
import { AgentType } from '../types/agents';

export function useAgentRouter() {
  const router = useRouter();

  const navigateToAgent = (agentType: AgentType, params?: any) => {
    // Navigate to the chat screen within tabs
    router.push({ pathname: '/chat', params: { agentType, ...params } });
  };

  return { navigateToAgent };
}
