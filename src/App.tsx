import { DndContext, type DragEndEvent } from '@dnd-kit/core';
import { useMagnetStore } from './store/useMagnetStore';
import WordMagnet from './components/WordMagnet';
import FridgeDoor from './components/FridgeDoor';
import './App.css';

export default function App() {
  const { magnets, moveMagnet, loadExtraWords } = useMagnetStore();

  const bankMagnets = magnets.filter((magnet) => magnet.status === 'bank');
  const fridgeMagnets = magnets.filter((magnet) => magnet.status === 'fridge');

  const handleDragEnd = (event: DragEndEvent) => {
    if (!event.over || event.over.id !== 'fridge') return;

    const translated = event.active.rect.current.translated;
    const fridgeRect = event.over.rect;

    if (!translated || !fridgeRect) return;

    const x = translated.left - fridgeRect.left;
    const y = translated.top - fridgeRect.top;

    moveMagnet(String(event.active.id), x, y);
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="page">
        <div className="top-bar print-hidden">
          <div>
            <h1>Fridge poetry</h1>
            <p>Drag words to fridge door and locate them freely.</p>
          </div>

          <div className="top-buttons">
            <button className="yellow-btn" onClick={loadExtraWords}>
              Load extra words 💡
            </button>
            <button className="dark-btn" onClick={() => window.print()}>
              Print the poem 🖨️
            </button>
          </div>
        </div>

        <div className="content">
          <div className="word-bank print-hidden">
            <h3>WORD BANK</h3>
            <div className="bank-list">
              {bankMagnets.map((magnet) => (
                <WordMagnet key={magnet.id} magnet={magnet} />
              ))}
            </div>
          </div>

          <FridgeDoor>
            {fridgeMagnets.map((magnet) => (
              <WordMagnet key={magnet.id} magnet={magnet} />
            ))}
          </FridgeDoor>
        </div>
      </div>
    </DndContext>
  );
}