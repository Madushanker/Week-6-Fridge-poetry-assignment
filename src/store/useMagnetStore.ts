import { create } from 'zustand';
import type { Magnet } from '../types/magnet';

interface MagnetStore {
  magnets: Magnet[];
  moveMagnet: (id: string, x: number, y: number) => void;
  loadExtraWords: () => void;
}

const initialMagnets: Magnet[] = [
  { id: '1', word: 'summer', status: 'bank', x: 0, y: 0 },
  { id: '2', word: 'night', status: 'bank', x: 0, y: 0 },
  { id: '3', word: 'is', status: 'bank', x: 0, y: 0 },
  { id: '4', word: 'hot', status: 'bank', x: 0, y: 0 },
  { id: '5', word: 'and', status: 'bank', x: 0, y: 0 },
  { id: '6', word: 'code', status: 'bank', x: 0, y: 0 },
  { id: '7', word: 'bug', status: 'bank', x: 0, y: 0 },
];

export const useMagnetStore = create<MagnetStore>((set) => ({
  magnets: initialMagnets,

  moveMagnet: (id, x, y) =>
    set((state) => ({
      magnets: state.magnets.map((magnet) =>
        magnet.id === id
          ? { ...magnet, status: 'fridge', x, y }
          : magnet
      ),
    })),

  loadExtraWords: () =>
    set((state) => ({
      magnets: [
        ...state.magnets,
        { id: '8', word: 'beautiful', status: 'bank', x: 0, y: 0 },
        { id: '9', word: 'dream', status: 'bank', x: 0, y: 0 },
      ],
    })),
}));