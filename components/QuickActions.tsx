import React from 'react';
import { View, TouchableOpacity, Text, ScrollView } from 'react-native';
import { AgentType } from '../types/agents';

interface Props {
  agentType: AgentType;
  onAction: (action: string) => void;
}

const QUICK_ACTIONS: Record<AgentType, string[]> = {
  product: ['Create Product', 'View Products', 'Search Products'],
  instance: ['Add Variants', 'Check Stock', 'Update Inventory'],
  order: ['Today\'s Orders', 'Pending Orders', 'Delivered Orders'],
  service: ['Create Service', 'View Slots', 'Add Time Slots'],
  analytics: ['Today Sales', 'This Week', 'This Month'],
  discovery: ['Search Products', 'Browse Stores', 'Nearby Stores'],
  customer: ['Order History', 'Track Order', 'Reorder'],
  booking: ['Book Appointment', 'View Bookings', 'Cancel Booking'],
  node: ['Update Settings', 'View Profile', 'Manage Team'],
  admin: ['User Management', 'Platform Stats', 'System Health'],
};

export function QuickActions({ agentType, onAction }: Props) {
  const actions = QUICK_ACTIONS[agentType] || [];

  return (
    <View style={{ backgroundColor: 'white', padding: 8 }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {actions.map(action => (
          <TouchableOpacity
            key={action}
            style={{
              backgroundColor: 'white',
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 16,
              marginRight: 8,
              borderWidth: 1,
              borderColor: '#ddd',
            }}
            onPress={() => onAction(action)}
          >
            <Text style={{ fontSize: 12 }}>{action}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
