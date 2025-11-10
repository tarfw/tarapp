import { View } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import { AgentChat } from '../components/AgentChat';
import { AGENT_CONFIGS } from '../config/agents';

export default function Chat() {
  const { agentType } = useLocalSearchParams<{ agentType: string }>();

  if (!agentType) {
    return <View style={{ flex: 1, backgroundColor: 'white' }} />;
  }

  // Determine context based on agent scope
  const config = AGENT_CONFIGS[agentType as keyof typeof AGENT_CONFIGS];
  let context: any = { conversationId: 'test-conversation' };

  if (config.scope === 'node') {
    context = { ...context, role: 'nodeowner', nodeId: 'test-node' };
  } else if (config.scope === 'customer') {
    context = { ...context, role: 'customer', userId: 'test-user' };
  } else if (config.scope === 'admin') {
    context = { ...context, role: 'admin' };
  }

  return (
    <>
      <Stack.Screen
        options={{
          title: config?.name || 'Chat',
          headerStyle: {
            backgroundColor: 'white',
            borderBottomWidth: 0,
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: 'black',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
        }}
      />
      <View style={{ flex: 1, backgroundColor: 'white' }}>
        <AgentChat agentType={agentType as any} context={context} />
      </View>
    </>
  );
}
