import React from 'react';
import { View, Text } from 'react-native';
import { AgentMessage } from '../types/agents';

interface Props {
  message: AgentMessage;
}

export function MessageBubble({ message }: Props) {
  const isUser = message.role === 'user';

  return (
    <View
      style={{
        alignSelf: isUser ? 'flex-end' : 'flex-start',
        backgroundColor: isUser ? '#007AFF' : '#E5E5EA',
        padding: 12,
        margin: 4,
        borderRadius: 16,
        maxWidth: '80%',
      }}
    >
      <Text style={{ color: isUser ? 'white' : 'black' }}>{message.content}</Text>
      <Text
        style={{
          fontSize: 10,
          color: isUser ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.5)',
          marginTop: 4,
        }}
      >
        {new Date(message.timestamp).toLocaleTimeString()}
      </Text>
    </View>
  );
}
