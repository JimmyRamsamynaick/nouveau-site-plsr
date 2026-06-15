'use client';

import { useMemo, useSyncExternalStore } from "react";
import {
  createStory,
  DemoLiveStream,
  DemoStory,
  DemoUser,
  ensureDemoData,
  getCurrentUser,
  getLiveStreams,
  getStories,
  getUsers,
  loginUser,
  logoutUser,
  PLSR_DATA_EVENT,
  registerUser,
  searchUsers,
  startLive,
  stopLive,
} from "@/lib/demo-store";

interface DemoSnapshot {
  currentUser: DemoUser | null;
  liveStreams: DemoLiveStream[];
  stories: DemoStory[];
  users: DemoUser[];
}

const emptySnapshot: DemoSnapshot = {
  currentUser: null,
  liveStreams: [],
  stories: [],
  users: [],
};

let cachedSnapshot: DemoSnapshot = emptySnapshot;
let cachedSignature = "";

function readSnapshot(): DemoSnapshot {
  if (typeof window === "undefined") {
    return emptySnapshot;
  }

  ensureDemoData();

  const signature = [
    window.localStorage.getItem("plsr.demo.users") ?? "",
    window.localStorage.getItem("plsr.demo.session") ?? "",
    window.localStorage.getItem("plsr.demo.stories") ?? "",
    window.localStorage.getItem("plsr.demo.live-streams") ?? "",
  ].join("::");

  if (signature === cachedSignature) {
    return cachedSnapshot;
  }

  cachedSignature = signature;
  cachedSnapshot = {
    currentUser: getCurrentUser(),
    liveStreams: getLiveStreams(),
    stories: getStories(),
    users: getUsers(),
  };

  return cachedSnapshot;
}

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }

  const handleDataUpdate = () => {
    onStoreChange();
  };

  window.addEventListener(PLSR_DATA_EVENT, handleDataUpdate);
  window.addEventListener("storage", handleDataUpdate);

  return () => {
    window.removeEventListener(PLSR_DATA_EVENT, handleDataUpdate);
    window.removeEventListener("storage", handleDataUpdate);
  };
}

export function useDemoApp() {
  const snapshot = useSyncExternalStore(subscribe, readSnapshot, () => emptySnapshot);

  const creators = useMemo(
    () => snapshot.users.filter((user) => user.role === "CREATOR"),
    [snapshot.users],
  );

  return {
    isReady: typeof window !== "undefined",
    currentUser: snapshot.currentUser,
    users: snapshot.users,
    creators,
    liveStreams: snapshot.liveStreams,
    stories: snapshot.stories,
    searchUsers,
    login: (input: { email: string; password: string }) => {
      const user = loginUser(input);
      return user;
    },
    register: (input: {
      username: string;
      email: string;
      password: string;
      role: "CLIENT" | "CREATOR";
    }) => {
      const user = registerUser(input);
      return user;
    },
    logout: () => {
      logoutUser();
    },
    postStory: (input: { userId: string; caption: string; imageUrl?: string }) => {
      const story = createStory(input);
      return story;
    },
    launchLive: (input: {
      userId: string;
      title: string;
      category: string;
      isHD: boolean;
      isPremium: boolean;
      thumbnailUrl?: string;
    }) => {
      const stream = startLive(input);
      return stream;
    },
    endLive: (streamId: string, userId: string) => {
      stopLive(streamId, userId);
    },
  };
}
