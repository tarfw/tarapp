import { init, i } from '@instantdb/react-native';

// Basic schema - will expand later
const schema = i.schema({
  entities: {
    tasks: i.entity({
      id: i.string(),
      title: i.string(),
      status: i.string(),
      priority: i.string(),
      createdAt: i.number(),
    }),
  },
});

export const db = init({
  appId: process.env.EXPO_PUBLIC_INSTANTDB_APP_ID || 'your-app-id',
  schema,
});
