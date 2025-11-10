import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, KeyboardAvoidingView, Platform, ScrollView, Modal, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { AGENT_CONFIGS } from '../config/agents';
import { AgentType } from '../types/agents';



export default function Agents() {
  const [inputText, setInputText] = useState('');
  const [currentAgent, setCurrentAgent] = useState<AgentType>('discovery');
  const [modalVisible, setModalVisible] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: '1',
      role: 'assistant' as const,
      content: 'Hello! I\'m your Discovery Agent. I can help you search products & stores. What would you like to find?',
      timestamp: Date.now(),
    }
  ]);

  const handleSend = () => {
    if (inputText.trim()) {
      const userMessage = {
        id: Date.now().toString(),
        role: 'user' as const,
        content: inputText.trim(),
        timestamp: Date.now(),
      };

      setMessages(prev => [...prev, userMessage]);
      setInputText('');

      // Simulate AI response
      setTimeout(() => {
        const aiMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant' as const,
          content: `I understand you said: "${inputText.trim()}". As a Product Agent, I can help you with product management, inventory updates, and more. Would you like me to create a new product or check your current inventory?`,
          timestamp: Date.now(),
        };
        setMessages(prev => [...prev, aiMessage]);
      }, 1000);
    }
  };

  const handleAgentSelect = (agent: AgentType) => {
    setCurrentAgent(agent);
    setModalVisible(false);
    // Reset messages or update initial message
    setMessages([
      {
        id: '1',
        role: 'assistant' as const,
        content: `Hello! I'm your ${AGENT_CONFIGS[agent].name}. ${AGENT_CONFIGS[agent].description}. What would you like to do?`,
        timestamp: Date.now(),
      }
    ]);
  };

  const renderMessage = (message: typeof messages[0]) => (
    <View
      key={message.id}
      style={{
        alignSelf: message.role === 'user' ? 'flex-end' : 'flex-start',
        backgroundColor: message.role === 'user' ? '#007AFF' : '#F0F0F0',
        padding: 12,
        borderRadius: 18,
        marginVertical: 4,
        maxWidth: '80%',
        borderBottomLeftRadius: message.role === 'user' ? 18 : 4,
        borderBottomRightRadius: message.role === 'user' ? 4 : 18,
      }}
    >
      <Text style={{ color: message.role === 'user' ? 'white' : 'black', fontSize: 16 }}>
        {message.content}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
      {/* Header with selected agent */}
      <View style={{
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E5EA',
        backgroundColor: 'white'
      }}>
        <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'black', marginBottom: 4 }}>
          {AGENT_CONFIGS[currentAgent].name}
        </Text>
        <Text style={{ fontSize: 20, color: '#666', fontWeight: '400' }}>
          {AGENT_CONFIGS[currentAgent].description}
        </Text>
      </View>

      {/* Chat messages */}
      <ScrollView
        style={{ flex: 1, padding: 16 }}
        contentContainerStyle={{ paddingBottom: 20 }}
      >
        {messages.map(renderMessage)}
      </ScrollView>

      {/* Top divider */}
      <View style={{ height: 1, backgroundColor: '#E5E5EA' }} />

      {/* Agents selector */}
      <View style={{ paddingHorizontal: 16, paddingVertical: 8, backgroundColor: 'white', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <TouchableOpacity
          style={{
            borderWidth: 1,
            borderColor: '#ccc',
            borderRadius: 20,
            paddingHorizontal: 12,
            paddingVertical: 8,
            flexDirection: 'row',
            alignItems: 'center',
          }}
          onPress={() => setModalVisible(true)}
        >
          <Text style={{ fontSize: 16, marginRight: 4 }}>{AGENT_CONFIGS[currentAgent].icon}</Text>
          <Text style={{ fontSize: 14, color: '#666' }}>{AGENT_CONFIGS[currentAgent].name}</Text>
        </TouchableOpacity>
        <Text style={{ fontSize: 16, color: '#666' }}>@</Text>
      </View>

      {/* Bottom input bar - OpenAI style */}
      <View style={{
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#E5E5EA',
        paddingHorizontal: 16,
        paddingVertical: 12,
        paddingBottom: Platform.OS === 'ios' ? 34 : 12,
      }}>
        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#F2F2F7',
          borderRadius: 25,
          paddingHorizontal: 16,
          paddingVertical: 8,
        }}>
          <TextInput
            style={{
              flex: 1,
              fontSize: 16,
              paddingVertical: 4,
            }}
            placeholder="Message..."
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={handleSend}
            multiline
          />
          <TouchableOpacity
            onPress={handleSend}
            disabled={!inputText.trim()}
            style={{
              marginLeft: 8,
              padding: 8,
              backgroundColor: inputText.trim() ? '#007AFF' : '#D1D1D6',
              borderRadius: 20,
            }}
          >
            <Ionicons
              name="send"
              size={16}
              color={inputText.trim() ? 'white' : '#8E8E93'}
            />
          </TouchableOpacity>
        </View>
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
    </SafeAreaView>
  );
}
