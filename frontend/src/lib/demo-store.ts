export type UserRole = "CLIENT" | "CREATOR";

export interface DemoUser {
  id: string;
  username: string;
  displayName: string;
  email: string;
  password: string;
  role: UserRole;
  bio: string;
  avatarUrl: string;
  coverUrl: string;
  category: string;
  age: number;
  isPremium: boolean;
  createdAt: string;
}

export interface DemoSession {
  userId: string;
}

export interface DemoStory {
  id: string;
  userId: string;
  caption: string;
  imageUrl?: string;
  createdAt: string;
  expiresAt: string;
}

export interface DemoLiveStream {
  id: string;
  streamerId: string;
  title: string;
  category: string;
  isHD: boolean;
  isPremium: boolean;
  viewers: number;
  thumbnailUrl: string;
  startedAt: string;
  endedAt?: string;
  isActive: boolean;
}

const STORAGE_KEYS = {
  users: "plsr.demo.users",
  session: "plsr.demo.session",
  stories: "plsr.demo.stories",
  liveStreams: "plsr.demo.live-streams",
} as const;

export const PLSR_DATA_EVENT = "plsr:data-updated";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

const defaultUsers: DemoUser[] = [
  {
    id: "user-lexie",
    username: "lexie",
    displayName: "Lexie",
    email: "lexie@plsr.local",
    password: "demo12345",
    role: "CREATOR",
    bio: "Createur goth et lives a theme avec contenus premium et stories quotidiennes.",
    avatarUrl: "https://api.dicebear.com/9.x/glass/svg?seed=lexie",
    coverUrl: "https://picsum.photos/seed/lexie-cover/1200/400",
    category: "Goth",
    age: 24,
    isPremium: true,
    createdAt: "2026-05-01T10:00:00.000Z",
  },
  {
    id: "user-nova",
    username: "nova",
    displayName: "Nova Flame",
    email: "nova@plsr.local",
    password: "demo12345",
    role: "CREATOR",
    bio: "Lives chill, backstage de shootings et stories qui disparaissent en 24h.",
    avatarUrl: "https://api.dicebear.com/9.x/glass/svg?seed=nova",
    coverUrl: "https://picsum.photos/seed/nova-cover/1200/400",
    category: "Lifestyle",
    age: 27,
    isPremium: false,
    createdAt: "2026-05-10T10:00:00.000Z",
  },
  {
    id: "user-kenzo",
    username: "kenzo",
    displayName: "Kenzo",
    email: "kenzo@plsr.local",
    password: "demo12345",
    role: "CLIENT",
    bio: "Membre actif de la communaute PLSR.",
    avatarUrl: "https://api.dicebear.com/9.x/glass/svg?seed=kenzo",
    coverUrl: "https://picsum.photos/seed/kenzo-cover/1200/400",
    category: "Fan",
    age: 31,
    isPremium: false,
    createdAt: "2026-05-12T10:00:00.000Z",
  },
];

const defaultStories: DemoStory[] = [
  {
    id: "story-lexie-1",
    userId: "user-lexie",
    caption: "Backstage du live de ce soir. On se retrouve a 21h !",
    imageUrl: "https://picsum.photos/seed/story-lexie/500/800",
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    expiresAt: new Date(Date.now() + 22 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "story-nova-1",
    userId: "user-nova",
    caption: "Nouveau decor, nouvelles stories aujourd'hui.",
    imageUrl: "https://picsum.photos/seed/story-nova/500/800",
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    expiresAt: new Date(Date.now() + 18 * 60 * 60 * 1000).toISOString(),
  },
];

const defaultLiveStreams: DemoLiveStream[] = [
  {
    id: "live-lexie-1",
    streamerId: "user-lexie",
    title: "Session live premium",
    category: "Goth",
    isHD: true,
    isPremium: true,
    viewers: 184,
    thumbnailUrl: "https://picsum.photos/seed/live-lexie/900/506",
    startedAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    isActive: true,
  },
];

function canUseStorage() {
  return typeof window !== "undefined";
}

function generateId(prefix: string) {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }

  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function readJson<T>(key: string, fallback: T): T {
  if (!canUseStorage()) {
    return fallback;
  }

  const value = window.localStorage.getItem(key);

  if (!value) {
    return fallback;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

function broadcastUpdate() {
  if (!canUseStorage()) {
    return;
  }

  window.dispatchEvent(new Event(PLSR_DATA_EVENT));
}

export function ensureDemoData() {
  if (!canUseStorage()) {
    return;
  }

  if (!window.localStorage.getItem(STORAGE_KEYS.users)) {
    writeJson(STORAGE_KEYS.users, defaultUsers);
  }

  if (!window.localStorage.getItem(STORAGE_KEYS.stories)) {
    writeJson(STORAGE_KEYS.stories, defaultStories);
  }

  if (!window.localStorage.getItem(STORAGE_KEYS.liveStreams)) {
    writeJson(STORAGE_KEYS.liveStreams, defaultLiveStreams);
  }

  cleanupExpiredStories();
}

export function getUsers() {
  ensureDemoData();
  return readJson<DemoUser[]>(STORAGE_KEYS.users, defaultUsers);
}

function saveUsers(users: DemoUser[]) {
  writeJson(STORAGE_KEYS.users, users);
  broadcastUpdate();
}

export function getCreators() {
  return getUsers().filter((user) => user.role === "CREATOR");
}

export function getUserById(userId: string) {
  return getUsers().find((user) => user.id === userId) ?? null;
}

export function getUserByUsername(username: string) {
  const normalizedUsername = username.trim().toLowerCase();

  return (
    getUsers().find((user) => user.username.toLowerCase() === normalizedUsername) ??
    null
  );
}

export function getCurrentSession() {
  ensureDemoData();
  return readJson<DemoSession | null>(STORAGE_KEYS.session, null);
}

export function getCurrentUser() {
  const session = getCurrentSession();

  if (!session) {
    return null;
  }

  return getUserById(session.userId);
}

export function setCurrentSession(userId: string | null) {
  if (!canUseStorage()) {
    return;
  }

  if (userId) {
    writeJson(STORAGE_KEYS.session, { userId });
  } else {
    window.localStorage.removeItem(STORAGE_KEYS.session);
  }

  broadcastUpdate();
}

export function registerUser(input: {
  username: string;
  email: string;
  password: string;
  role: UserRole;
}) {
  const username = input.username.trim();
  const email = input.email.trim().toLowerCase();
  const users = getUsers();

  if (users.some((user) => user.username.toLowerCase() === username.toLowerCase())) {
    throw new Error("Ce nom d'utilisateur est deja utilise.");
  }

  if (users.some((user) => user.email.toLowerCase() === email)) {
    throw new Error("Cet email est deja utilise.");
  }

  const user: DemoUser = {
    id: generateId("user"),
    username,
    displayName: username,
    email,
    password: input.password,
    role: input.role,
    bio:
      input.role === "CREATOR"
        ? "Nouveau createur sur PLSR. Lives et stories a venir."
        : "Nouveau membre de la communaute PLSR.",
    avatarUrl: `https://api.dicebear.com/9.x/glass/svg?seed=${encodeURIComponent(
      username,
    )}`,
    coverUrl: `https://picsum.photos/seed/${encodeURIComponent(username)}/1200/400`,
    category: input.role === "CREATOR" ? "Createur" : "Fan",
    age: 21,
    isPremium: false,
    createdAt: new Date().toISOString(),
  };

  saveUsers([user, ...users]);
  setCurrentSession(user.id);

  return user;
}

export function loginUser(input: { email: string; password: string }) {
  const email = input.email.trim().toLowerCase();
  const user = getUsers().find(
    (item) =>
      item.email.toLowerCase() === email && item.password === input.password,
  );

  if (!user) {
    throw new Error("Email ou mot de passe incorrect.");
  }

  setCurrentSession(user.id);

  return user;
}

export function logoutUser() {
  setCurrentSession(null);
}

export function cleanupExpiredStories() {
  const stories = readJson<DemoStory[]>(STORAGE_KEYS.stories, defaultStories);
  const now = Date.now();
  const activeStories = stories.filter(
    (story) => new Date(story.expiresAt).getTime() > now,
  );

  if (activeStories.length !== stories.length) {
    writeJson(STORAGE_KEYS.stories, activeStories);
  }
}

export function getStories() {
  ensureDemoData();
  cleanupExpiredStories();

  return readJson<DemoStory[]>(STORAGE_KEYS.stories, defaultStories).sort(
    (firstStory, secondStory) =>
      new Date(secondStory.createdAt).getTime() -
      new Date(firstStory.createdAt).getTime(),
  );
}

function saveStories(stories: DemoStory[]) {
  writeJson(STORAGE_KEYS.stories, stories);
  broadcastUpdate();
}

export function getStoriesByUser(userId: string) {
  return getStories().filter((story) => story.userId === userId);
}

export function createStory(input: {
  userId: string;
  caption: string;
  imageUrl?: string;
}) {
  const user = getUserById(input.userId);

  if (!user) {
    throw new Error("Utilisateur introuvable.");
  }

  const createdAt = new Date();
  const story: DemoStory = {
    id: generateId("story"),
    userId: input.userId,
    caption: input.caption.trim(),
    imageUrl: input.imageUrl?.trim() || undefined,
    createdAt: createdAt.toISOString(),
    expiresAt: new Date(createdAt.getTime() + DAY_IN_MS).toISOString(),
  };

  saveStories([story, ...getStories()]);

  return story;
}

export function getLiveStreams() {
  ensureDemoData();

  return readJson<DemoLiveStream[]>(STORAGE_KEYS.liveStreams, defaultLiveStreams)
    .filter((stream) => stream.isActive)
    .sort(
      (firstStream, secondStream) =>
        new Date(secondStream.startedAt).getTime() -
        new Date(firstStream.startedAt).getTime(),
    );
}

function saveLiveStreams(streams: DemoLiveStream[]) {
  writeJson(STORAGE_KEYS.liveStreams, streams);
  broadcastUpdate();
}

export function getLiveStreamById(streamId: string) {
  return getLiveStreams().find((stream) => stream.id === streamId) ?? null;
}

export function startLive(input: {
  userId: string;
  title: string;
  category: string;
  isHD: boolean;
  isPremium: boolean;
  thumbnailUrl?: string;
}) {
  const user = getUserById(input.userId);

  if (!user || user.role !== "CREATOR") {
    throw new Error("Seuls les createurs peuvent lancer un live.");
  }

  const existingStreams = readJson<DemoLiveStream[]>(
    STORAGE_KEYS.liveStreams,
    defaultLiveStreams,
  );

  const nextStreams = existingStreams.map((stream) =>
    stream.streamerId === input.userId && stream.isActive
      ? {
          ...stream,
          isActive: false,
          endedAt: new Date().toISOString(),
        }
      : stream,
  );

  const stream: DemoLiveStream = {
    id: generateId("live"),
    streamerId: input.userId,
    title: input.title.trim(),
    category: input.category.trim() || user.category,
    isHD: input.isHD,
    isPremium: input.isPremium,
    viewers: Math.floor(Math.random() * 120) + 10,
    thumbnailUrl:
      input.thumbnailUrl?.trim() ||
      `https://picsum.photos/seed/${encodeURIComponent(user.username)}/900/506`,
    startedAt: new Date().toISOString(),
    isActive: true,
  };

  saveLiveStreams([stream, ...nextStreams]);

  return stream;
}

export function stopLive(streamId: string, userId: string) {
  const streams = readJson<DemoLiveStream[]>(
    STORAGE_KEYS.liveStreams,
    defaultLiveStreams,
  );
  const nextStreams = streams.map((stream) =>
    stream.id === streamId && stream.streamerId === userId
      ? {
          ...stream,
          isActive: false,
          endedAt: new Date().toISOString(),
        }
      : stream,
  );

  saveLiveStreams(nextStreams);
}

export function searchUsers(query: string) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [];
  }

  return getUsers()
    .filter((user) =>
      [user.username, user.displayName, user.email].some((value) =>
        value.toLowerCase().includes(normalizedQuery),
      ),
    )
    .slice(0, 6);
}
