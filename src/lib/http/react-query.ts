
import { QueryClient, DefaultOptions } from '@tanstack/react-query';

// Default options for all queries
const defaultOptions: DefaultOptions = {
  queries: {
    // Automatically refetch when window regains focus
    refetchOnWindowFocus: false,
    
    // Retry failed requests 3 times with exponential backoff
    retry: (failureCount: number, error: unknown) => {
      // Don't retry on 4xx errors (client errors)
      if (typeof error === 'object' && error !== null && 'statusCode' in error) {
        const status = (error as { statusCode?: number }).statusCode;
        if (typeof status === 'number' && status >= 400 && status < 500) {
          return false;
        }
      }
      return failureCount < 3;
    },
    
    // Stale time - how long data is considered fresh (5 minutes)
    staleTime: 5 * 60 * 1000,
    
    // Cache time - how long unused data stays in cache (10 minutes)
    gcTime: 10 * 60 * 1000, // formerly cacheTime in v4
    
    // Refetch interval (disabled by default)
    refetchInterval: false,
  },
  mutations: {
    // Retry mutations once on failure
    retry: 1,
  },
};

// Create a client
export function makeQueryClient() {
  return new QueryClient({
    defaultOptions,
  });
}

// Singleton client for app router
let browserQueryClient: QueryClient | undefined = undefined;

export function getQueryClient() {
  // Server: always create a new query client
  if (typeof window === 'undefined') {
    return makeQueryClient();
  }

  // Browser: create a new query client if we don't have one yet
  if (!browserQueryClient) {
    browserQueryClient = makeQueryClient();
  }

  return browserQueryClient;
}

// Query key factories for better cache management
export const queryKeys = {
  auth: {
    all: ['auth'] as const,
    user: () => [...queryKeys.auth.all, 'user'] as const,
    session: () => [...queryKeys.auth.all, 'session'] as const,
  },
  receipts: {
    all: ['receipts'] as const,
    lists: () => [...queryKeys.receipts.all, 'list'] as const,
    list: (filters: unknown) => [...queryKeys.receipts.lists(), filters] as const,
    details: () => [...queryKeys.receipts.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.receipts.details(), id] as const,
  },
  // Add more modules as needed
};
