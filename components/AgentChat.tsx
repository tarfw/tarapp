import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, KeyboardAvoidingView, Platform, Modal, FlatList } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useAgent } from '../hooks/useAgent';
import { MessageBubble } from './MessageBubble';
import { QuickActions } from './QuickActions';
import { AgentType, AgentContext } from '../types/agents';
import { AGENT_CONFIGS } from '../config/agents';

interface Props {
  agentType: AgentType;
  context: Partial<AgentContext>;
}

export function AgentChat({ agentType, context }: Props) {
  const [inputText, setInputText] = useState('');
  const [currentAgent, setCurrentAgent] = useState<AgentType>('discovery');
  const [modalVisible, setModalVisible] = useState(false);
  const { messages, loading, sendMessage } = useAgent(currentAgent, context);

  const handleSend = () => {
    if (inputText.trim()) {
      sendMessage(inputText.trim());
      setInputText('');
    }
  };

  const handleQuickAction = (action: string) => {
    sendMessage(action);
  };

  const handleAgentSelect = (agent: AgentType) => {
    setCurrentAgent(agent);
    setModalVisible(false);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: 'white' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <FlashList
        data={[...messages].reverse()}
        renderItem={({ item }) => <MessageBubble message={item} />}
        keyExtractor={(item) => item.id}
        style={{ flex: 1, padding: 16 }}
        contentContainerStyle={{ flexDirection: 'column-reverse' }}
      />

      <QuickActions agentType={currentAgent} onAction={handleQuickAction} />

      <View style={{ paddingHorizontal: 16, paddingVertical: 8, backgroundColor: 'white' }}>
        <TouchableOpacity
          style={{
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 20,
            paddingHorizontal: 12,
            paddingVertical: 8,
            flexDirection: 'row',
            alignItems: 'center',
            alignSelf: 'flex-start',
          }}
          onPress={() => setModalVisible(true)}
        >
          <Text style={{ fontSize: 16, marginRight: 4 }}>{AGENT_CONFIGS[currentAgent].icon}</Text>
          <Text style={{ fontSize: 14, color: '#666' }}>{AGENT_CONFIGS[currentAgent].name}</Text>
        </TouchableOpacity>
      </View>

      <View style={{ flexDirection: 'row', padding: 16, backgroundColor: 'white', alignItems: 'center' }}>
        <TextInput
          style={{
            flex: 1,
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 20,
            paddingHorizontal: 16,
            paddingVertical: 8,
            marginRight: 8,
          }}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Type a message..."
          onSubmitEditing={handleSend}
        />
        <TouchableOpacity
          style={{
            backgroundColor: '#007AFF',
            borderRadius: 20,
            paddingHorizontal: 16,
            paddingVertical: 8,
            justifyContent: 'center',
          }}
          onPress={handleSend}
          disabled={loading}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            {loading ? '...' : 'Send'}
          </Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={modalVisible}
        animationType="slide"
        presentationStyle="fullScreen"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={{ flex: 1, backgroundColor: 'white' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#ccc' }}>
            <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Select Agent</Text>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={{ fontSize: 18, color: '#007AFF' }}>Done</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={Object.values(AGENT_CONFIGS)}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  padding: 16,
                  borderBottomWidth: 1,
                  borderBottomColor: '#eee',
                }}
                onPress={() => handleAgentSelect(item.id)}
              >
                <Text style={{ fontSize: 24, marginRight: 12 }}>{item.icon}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{item.name}</Text>
                  <Text style={{ fontSize: 14, color: '#666' }}>{item.description}</Text>
                </View>
                {currentAgent === item.id && (
                  <Text style={{ fontSize: 18, color: '#007AFF' }}>✓</Text>
                )}
              </TouchableOpacity>
            )}
          />
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}
