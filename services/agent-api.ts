import { APIResponse, SendMessageRequest, SendMessageResponse } from '../types/api';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3141';

export class AgentAPI {
  async sendMessage(agentType: string, message: string, context: any): Promise<APIResponse<SendMessageResponse>> {
    try {
      const response = await fetch(`${API_URL}/agents/${agentType}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, ...context }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  async getConversationHistory(conversationId: string): Promise<APIResponse<any>> {
    try {
      const response = await fetch(`${API_URL}/conversations/${conversationId}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}
