import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { AgentType } from '../types/agents';
import { AGENT_CONFIGS } from '../config/agents';
import { useAgentRouter } from '../hooks/useAgentRouter';

interface Props {
  currentAgent: AgentType;
}

export function AgentHandoff({ currentAgent }: Props) {
  const { navigateToAgent } = useAgentRouter();
  const currentConfig = AGENT_CONFIGS[currentAgent];

  // Get related agents based on scope
  const relatedAgents = Object.values(AGENT_CONFIGS).filter(
    config => config.scope === currentConfig.scope && config.id !== currentAgent
  );

  if (relatedAgents.length === 0) return null;

  return (
    <View style={{ backgroundColor: 'white', padding: 8 }}>
      <Text style={{ fontSize: 14, fontWeight: 'bold', marginBottom: 8 }}>
        Switch Agent:
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {relatedAgents.map(agent => (
          <TouchableOpacity
            key={agent.id}
            style={{
              backgroundColor: agent.color,
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 16,
              marginRight: 8,
            }}
            onPress={() => navigateToAgent(agent.id)}
          >
            <Text style={{ color: 'white', fontSize: 12 }}>{agent.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
