/**
 * Instagram-FCA TypeScript Definitions
 * Unofficial Instagram Chat API for Node.js
 * 
 * @author Gtajisan <ffjisan804@gmail.com>
 * @github https://github.com/Gtajisan
 * @version 1.0.0
 */

import { EventEmitter } from 'events';

declare module 'instagram-fca' {
  export interface Credentials {
    username?: string;
    password?: string;
    appState?: Cookie[];
  }

  export interface Options {
    autoReconnect?: boolean;
    randomUserAgent?: boolean;
    userAgent?: string;
    proxy?: string;
    autoMarkRead?: boolean;
    selfListen?: boolean;
    emitReady?: boolean;
    listenTimeout?: number;
    listenInterval?: number;
    updatePresence?: boolean;
    forceLogin?: boolean;
    logLevel?: 'debug' | 'info' | 'warn' | 'error' | 'silent';
    sessionPath?: string;
  }

  export interface Cookie {
    key: string;
    value: string;
    domain?: string;
    path?: string;
    secure?: boolean;
    httpOnly?: boolean;
    expires?: string | number;
  }

  export interface User {
    userID: string;
    username: string;
    fullName: string;
    profilePic: string;
    isPrivate: boolean;
    isVerified: boolean;
    bio?: string;
    followerCount?: number;
    followingCount?: number;
    postCount?: number;
    externalUrl?: string;
  }

  export interface Thread {
    threadID: string;
    name: string;
    isGroup: boolean;
    participants: User[];
    unreadCount: number;
    lastMessage: Message | null;
    lastActivity: number;
    muted: boolean;
    isApproved: boolean;
  }

  export interface Message {
    messageID: string;
    threadID: string;
    senderID: string;
    body: string;
    timestamp: number;
    type: string;
    reactions: Reaction[];
    attachments: Attachment[];
    replyTo: string | null;
    isUnsent: boolean;
  }

  export interface MessageEvent {
    type: 'message';
    threadID: string;
    messageID: string;
    senderID: string;
    body: string;
    timestamp: number;
    isGroup: boolean;
    attachments: Attachment[];
    mentions: Record<string, string>;
  }

  export interface Attachment {
    type: 'photo' | 'video' | 'audio' | 'sticker' | 'share' | 'reel' | 'story';
    url: string;
    width?: number;
    height?: number;
    duration?: number;
    title?: string;
  }

  export interface Reaction {
    emoji: string;
    senderID: string;
  }

  export interface Friendship {
    following: boolean;
    followedBy: boolean;
    blocking: boolean;
    muting: boolean;
    isPrivate: boolean;
    incomingRequest: boolean;
    outgoingRequest: boolean;
  }

  export interface Presence {
    [userId: string]: {
      isActive: boolean;
      lastActivityAt: number;
      inThreads: string[];
    };
  }

  export interface HealthMetrics {
    status: string;
    userId: string;
    username: string;
    uptime: number;
    lastActivity: number;
    requestCount: number;
    errorCount: number;
    reconnectCount: number;
    realtimeConnected: boolean;
    ackCount: number;
    p95AckLatencyMs: number;
    isListening: boolean;
    deliveryAttempts: number;
    deliverySuccess: number;
    deliveryFailed: number;
    deliveryTimeouts: number;
  }

  export interface MemoryMetrics {
    cookieCount: number;
    hasValidSession: boolean;
    hasCsrfToken: boolean;
    hasAuthToken: boolean;
    pendingMessages: number;
    ackLatencyQueueSize: number;
  }

  export interface SendResult {
    threadID: string;
    messageID: string;
    timestamp: number;
  }

  export interface ThreadListResult {
    threads: Thread[];
    cursor: string | null;
    hasMore: boolean;
  }

  export interface CommentResult {
    commentID: string;
    text: string;
  }

  type Callback<T> = (error: Error | null, result?: T) => void;

  export class API extends EventEmitter {
    getCurrentUserID(): string;
    getCurrentUser(): { id: string; username: string };
    getAppState(): Cookie[];
    saveAppState(filePath: string): void;

    // Messaging
    sendMessage(text: string, threadID: string, callback?: Callback<SendResult>): Promise<SendResult>;
    sendPhoto(photoPath: string, threadID: string, callback?: Callback<SendResult>): Promise<SendResult>;
    sendVideo(videoPath: string, threadID: string, callback?: Callback<SendResult>): Promise<SendResult>;
    sendLink(url: string, threadID: string, text?: string, callback?: Callback<SendResult>): Promise<SendResult>;
    sendLike(threadID: string, callback?: Callback<SendResult>): Promise<SendResult>;
    deleteMessage(threadID: string, messageID: string, callback?: Callback<void>): Promise<boolean>;
    unsendMessage(threadID: string, messageID: string, callback?: Callback<void>): Promise<boolean>;
    reactMessage(threadID: string, messageID: string, emoji: string, callback?: Callback<void>): Promise<boolean>;
    sendTypingIndicator(threadID: string, isTyping?: boolean, callback?: Callback<void>): Promise<boolean>;

    // Thread Operations
    getThreadList(limit?: number, cursor?: string | null, callback?: Callback<ThreadListResult>): Promise<ThreadListResult>;
    getThreadInfo(threadID: string, callback?: Callback<Thread>): Promise<Thread>;
    createThread(userIDs: string | string[], message?: string, callback?: Callback<SendResult>): Promise<SendResult>;
    leaveThread(threadID: string, callback?: Callback<void>): Promise<boolean>;
    addUserToThread(threadID: string, userIDs: string | string[], callback?: Callback<void>): Promise<boolean>;
    removeUserFromThread(threadID: string, userID: string, callback?: Callback<void>): Promise<boolean>;
    setThreadName(threadID: string, name: string, callback?: Callback<void>): Promise<boolean>;
    setThreadPhoto(threadID: string, photoPath: string, callback?: Callback<void>): Promise<boolean>;
    muteThread(threadID: string, duration?: number, callback?: Callback<void>): Promise<boolean>;
    unmuteThread(threadID: string, callback?: Callback<void>): Promise<boolean>;
    markAsRead(threadID: string, itemID: string, callback?: Callback<void>): Promise<boolean>;
    markAsUnread(threadID: string, callback?: Callback<void>): Promise<boolean>;
    approvePendingThread(threadID: string, callback?: Callback<void>): Promise<boolean>;
    getPendingThreads(limit?: number, callback?: Callback<Thread[]>): Promise<Thread[]>;

    // User Operations
    getUserInfo(userID: string, callback?: Callback<User>): Promise<User>;
    searchUser(query: string, limit?: number, callback?: Callback<User[]>): Promise<User[]>;
    followUser(userID: string, callback?: Callback<void>): Promise<boolean>;
    unfollowUser(userID: string, callback?: Callback<void>): Promise<boolean>;
    blockUser(userID: string, callback?: Callback<void>): Promise<boolean>;
    unblockUser(userID: string, callback?: Callback<void>): Promise<boolean>;
    getFriendship(userID: string, callback?: Callback<Friendship>): Promise<Friendship>;
    getPresence(callback?: Callback<Presence>): Promise<Presence>;

    // Feed Operations
    getTimeline(limit?: number, callback?: Callback<any[]>): Promise<any[]>;
    getUserFeed(userID: string, limit?: number, callback?: Callback<any[]>): Promise<any[]>;
    getStoryFeed(callback?: Callback<any[]>): Promise<any[]>;

    // Media Operations
    likeMedia(mediaID: string, callback?: Callback<void>): Promise<boolean>;
    unlikeMedia(mediaID: string, callback?: Callback<void>): Promise<boolean>;
    commentMedia(mediaID: string, text: string, callback?: Callback<CommentResult>): Promise<CommentResult>;
    deleteComment(mediaID: string, commentID: string, callback?: Callback<void>): Promise<boolean>;
    saveMedia(mediaID: string, callback?: Callback<void>): Promise<boolean>;
    unsaveMedia(mediaID: string, callback?: Callback<void>): Promise<boolean>;

    // Listener
    listen(callback?: (error: Error | null, event?: MessageEvent) => void): Promise<() => void>;
    stopListening(): void;

    // Session
    logout(): Promise<void>;

    // Metrics
    getHealthMetrics(): HealthMetrics;
    getMemoryMetrics(): MemoryMetrics;
    setEditOptions(options: Partial<{ maxPendingEdits: number; editTTLms: number; ackTimeoutMs: number; maxResendAttempts: number }>): void;
    setBackoffOptions(options: Partial<{ base: number; factor: number; max: number; jitter: boolean }>): void;
    enableLazyPreflight(enabled: boolean): void;

    // Events
    on(event: 'message', listener: (event: MessageEvent) => void): this;
    on(event: 'ready', listener: () => void): this;
    on(event: 'error', listener: (error: Error) => void): this;
    on(event: 'listen', listener: () => void): this;
    on(event: 'stop', listener: () => void): this;
    on(event: 'logout', listener: () => void): this;
  }

  function login(credentials: Credentials, options?: Options): Promise<API>;
  function login(credentials: Credentials, options: Options, callback: Callback<API>): void;
  function login(credentials: Credentials, callback: Callback<API>): void;

  export default login;
  export { login };
  export const version: string;
  export const author: string;
}
