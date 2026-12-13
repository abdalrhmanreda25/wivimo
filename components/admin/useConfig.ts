'use client';

import { useEffect, useState } from 'react';
import type { Values } from '@/lib/appControl';
import { api, explain } from './api';

export type Param = { key: string; value: string; type: string; conditions: number };
export type Config = { etag: string; version: string; changedAt: number; params: Param[] };

/** The app's remote settings, and a way to publish changes to them. */
export function useConfig() {
  const [config, setConfig] = useState<Config | null>(null);
  const [problem, setProblem] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api<Config>('config').then(setConfig, (e) => setProblem(explain(e)));
  }, []);

  async function publish(values: Values, remove: string[] = []) {
    if (!config) return false;
    setBusy(true);
    setProblem('');
    try {
      setConfig(await api<Config>('config', 'PUT', { etag: config.etag, values, remove }));
      return true;
    } catch (e) {
      setProblem(explain(e));
      return false;
    } finally {
      setBusy(false);
    }
  }
  return { config, problem, busy, publish };
}
