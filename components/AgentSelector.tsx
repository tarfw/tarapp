import React from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { AgentConfig } from '../types/agents';
import { useRouter } from 'expo-router';

interface Props {
  agents: AgentConfig[];
}

export function AgentSelector({ agents }: Props) {
  const router = useRouter();

  const renderAgent = ({ item }: { item: AgentConfig }) => (
    <TouchableOpacity
      style={{
        backgroundColor: item.color,
        padding: 16,
        margin: 8,
        borderRadius: 8,
        alignItems: 'center',
      }}
      onPress={() => router.push({ pathname: '/chat', params: { agentType: item.id } })}
    >
      <Text style={{ fontSize: 24, marginBottom: 8 }}>{item.icon}</Text>
      <Text style={{ color: 'white', fontWeight: 'bold' }}>{item.name}</Text>
      <Text style={{ color: 'white', fontSize: 12, textAlign: 'center' }}>
        {item.description}
      </Text>
    </TouchableOpacity>
  );

  return (
    <FlatList
      data={agents}
      renderItem={renderAgent}
      keyExtractor={(item) => item.id}
      numColumns={2}
      contentContainerStyle={{ padding: 8 }}
    />
  );
}
