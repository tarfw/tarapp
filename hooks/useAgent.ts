import { useState, useCallback } from 'react';
import { AgentAPI } from '../services/agent-api';
import { AgentType, AgentMessage, AgentContext } from '../types/agents';

const agentAPI = new AgentAPI();

export function useAgent(agentType: AgentType, context: Partial<AgentContext>) {
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string>('');

  const sendMessage = useCallback(async (message: string) => {
    setLoading(true);

    const userMessage: AgentMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: Date.now(),
      agentType,
    };

    setMessages(prev => [...prev, userMessage]);

    const response = await agentAPI.sendMessage(agentType, message, context);

    if (response.success && response.data) {
      const assistantMessage: AgentMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.data.message,
        timestamp: Date.now(),
        agentType,
      };

      setMessages(prev => [...prev, assistantMessage]);
      setConversationId(response.data.conversationId);
    } else {
      // Handle error
      const errorMessage: AgentMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.error || 'Sorry, something went wrong.',
        timestamp: Date.now(),
        agentType,
      };

      setMessages(prev => [...prev, errorMessage]);
    }

    setLoading(false);
  }, [agentType, context]);

  return {
    messages,
    loading,
    conversationId,
    sendMessage,
  };
}
