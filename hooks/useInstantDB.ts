import { useEffect, useState } from 'react';
import { db } from '../config/instantdb';

export function useInstantDB<T>(
  query: any,
  deps: any[] = []
): { data: T | null; loading: boolean; error: string | null } {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = db.subscribeQuery(query, (result: any) => {
      if (result.error) {
        setError(result.error.message);
      } else {
        setData(result.data);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, deps);

  return { data, loading, error };
}

export function useInstantDBMutation() {
  const transact = async (tx: any) => {
    try {
      await db.transact(tx);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Transaction failed',
      };
    }
  };

  return { transact };
}
