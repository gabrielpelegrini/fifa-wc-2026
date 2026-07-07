'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { useWorldCupStore } from '@/store/worldCupStore';

interface ESPNMatchScore {
  matchId: string;
  homeScore: number | null;
  awayScore: number | null;
  status: 'upcoming' | 'live' | 'finished';
  minute?: number;
  displayClock?: string;
}

interface LiveScoresResponse {
  serverTime: string;
  scores: Record<string, ESPNMatchScore>;
  knockoutEvents?: Array<{
    homeAbbr: string;
    awayAbbr: string;
    homeName: string;
    awayName: string;
    homeScore: string;
    awayScore: string;
    statusName: string;
    clock?: number;
    displayClock?: string;
    shortDetail?: string;
    date?: string;
    time?: string;
    venue?: string;
    city?: string;
  }>;
  source: string;
}

const SLOW_POLL_MS = 5 * 60 * 1000;  // 5 minutes
const FAST_POLL_MS = 30 * 1000;       // 30 seconds

/**
 * Polls /api/live-scores with a mutex lock to prevent overlapping requests.
 * Supports fast mode (30s) for live minute-by-minute updates.
 */
export function useLiveScores() {
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const mountedRef = useRef(true);
  const pollingLock = useRef(false); // Mutex: prevent overlapping polls
  const [fastMode, setFastMode] = useState(false);

  // ⚡ Bolt Optimization: Removed state subscriptions from this hook.
  // By using useWorldCupStore.getState() inside the poll function,
  // we prevent top-level components (like page.tsx) that use this hook
  // from re-rendering every time lastPollTime or isRefreshing updates.
  // Components that actually need these values should subscribe to them directly.
  const poll = useCallback(async () => {
    // Mutex lock — skip if a poll is already in flight
    if (pollingLock.current) return;
    pollingLock.current = true;

    try {
      const {
        bulkUpdateFromESPN,
        updateKnockoutLive,
        setLastPollTime,
        setLiveMatches
      } = useWorldCupStore.getState();

      const url = `/api/live-scores`;
      const res = await fetch(url);
      if (!res.ok) return;

      let data: LiveScoresResponse;
      try {
        data = await res.json();
      } catch {
        return; // Invalid JSON — skip this poll
      }

      if (!mountedRef.current) return;

      if (data.source && data.source !== 'espn') {
        // API returned an error (timeout, etc.) — don't update state
        return;
      }

      if (data.scores && Object.keys(data.scores).length > 0) {
        bulkUpdateFromESPN(data.scores);
      }

      if (data.knockoutEvents && data.knockoutEvents.length > 0) {
        updateKnockoutLive(data.knockoutEvents);
      }

      // Clean liveMatches: remove entries for matches no longer live
      const currentLive = useWorldCupStore.getState().liveMatches;
      const newLive: Record<string, number> = {};
      for (const [matchId, minute] of Object.entries(currentLive)) {
        const score = data.scores?.[matchId];
        if (score && score.status === 'live') {
          newLive[matchId] = minute as number;
        }
      }
      if (Object.keys(newLive).length !== Object.keys(currentLive).length) {
        setLiveMatches(newLive);
      }

      setLastPollTime(new Date().toISOString());
    } catch {
      // Silently fail - polling will retry
    } finally {
      pollingLock.current = false;
    }
  }, []);

  // Restart interval when fastMode changes
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    const ms = fastMode ? FAST_POLL_MS : SLOW_POLL_MS;
    intervalRef.current = setInterval(poll, ms);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [poll, fastMode]);

  // Initial poll (uses same poll function — mutex prevents double)
  useEffect(() => {
    poll();
  }, [poll]);

  // Cleanup on unmount
  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  // Page Visibility: poll immediately when tab becomes visible
  useEffect(() => {
    const handleVisibility = () => {
      if (document.visibilityState === 'visible' && !pollingLock.current) {
        poll();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, [poll]);

  const toggleFastMode = useCallback(() => {
    setFastMode(prev => !prev);
  }, []);

  return { poll, fastMode, toggleFastMode };
}