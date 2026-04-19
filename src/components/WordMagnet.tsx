import { useDraggable } from '@dnd-kit/core';
import type { Magnet } from '../types/magnet';

interface WordMagnetProps {
  magnet: Magnet;
}

export default function WordMagnet({ magnet }: WordMagnetProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: magnet.id,
  });

  const style =
    magnet.status === 'fridge'
      ? {
          position: 'absolute' as const,
          left: `${magnet.x}px`,
          top: `${magnet.y}px`,
          transform: transform
            ? `translate(${transform.x}px, ${transform.y}px)`
            : undefined,
          zIndex: isDragging ? 1000 : 1,
        }
      : {
          position: 'relative' as const,
          transform: transform
            ? `translate(${transform.x}px, ${transform.y}px)`
            : undefined,
          zIndex: isDragging ? 1000 : 1,
        };

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      style={{
        ...style,
        display: 'inline-block',
        padding: '10px 14px',
        background: '#ffffff',
        color: '#1f2937',
        border: '1px solid #d1d5db',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        cursor: 'grab',
        fontWeight: 700,
        fontSize: '16px',
        lineHeight: 1.2,
        userSelect: 'none',
      }}
    >
      {magnet.word}
    </div>
  );
}