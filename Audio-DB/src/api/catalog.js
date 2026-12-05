import { useQuery } from '@tanstack/react-query';
import { apiFetch } from './client';

export const useIems= () => 
  useQuery({ queryKey: ['iems'],       
  queryFn: () => apiFetch('/api/iem') });

export const useIem= (id) => 
  useQuery({ queryKey: ['iems', id],
  queryFn: () => apiFetch(`/api/iem/${id}`) 
});

export const useHeadphones = () =>
  useQuery({ queryKey: ['headphones'], 
  queryFn: () => apiFetch('/api/hp') 
});

export const useHeadphone = (id) =>
  useQuery({ queryKey: ['headphones', id], 
  queryFn: () => apiFetch(`/api/hp/${id}`) 
});

export const useSignature= (id) => 
  useQuery({ queryKey: ['iems', id, 'signature'],
  queryFn: () => apiFetch(`/api/iem/${id}/signature`) 
});

export const usePlayers = (type) =>
  useQuery({ queryKey: ['players', { type }],
  queryFn: () => apiFetch(type ? `/api/player?type=${type}` : '/api/player'),
});

export const usePlayer = (id) =>
  useQuery({ queryKey: ['players', id], 
  queryFn: () => apiFetch(`/api/player/${id}`) 
});