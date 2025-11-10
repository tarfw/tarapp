export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface SendMessageRequest {
  message: string;
  context: any;
}

export interface SendMessageResponse {
  message: string;
  agentType: string;
  conversationId: string;
}
