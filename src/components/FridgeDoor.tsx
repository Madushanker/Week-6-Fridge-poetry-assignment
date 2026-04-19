import { useDroppable } from '@dnd-kit/core';
import type { ReactNode } from 'react';

interface FridgeDoorProps {
  children: ReactNode;
}

export default function FridgeDoor({ children }: FridgeDoorProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: 'fridge',
  });

  return (
    <div
      ref={setNodeRef}
      style={{
        position: 'relative',
        width: '860px',
        height: '460px',
        background: '#edf2f4',
        border: isOver ? '3px solid #60a5fa' : '3px solid #d1d5db',
        borderRadius: '24px',
        overflow: 'hidden',
      }}
    >
      {children}
    </div>
  );
}