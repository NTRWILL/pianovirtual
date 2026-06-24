import { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [samplerReady, setSamplerReady] = useState(false);
  const samplerRef = useRef(null);
  const keysActiveRef = useRef(new Set());

  const notas88 = [
    { nota: "A0", tipo: "branca" }, { nota: "A#0", tipo: "preta" }, { nota: "B0", tipo: "branca" },
    // Oitava 1
    { nota: "C1", tipo: "branca", char: "1" }, { nota: "C#1", tipo: "preta", char: "!" },
    { nota: "D1", tipo: "branca", char: "2" }, { nota: "D#1", tipo: "preta", char: "@" },
    { nota: "E1", tipo: "branca", char: "3" },
    { nota: "F1", tipo: "branca", char: "4" }, { nota: "F#1", tipo: "preta", char: "$" },
    { nota: "G1", tipo: "branca", char: "5" }, { nota: "G#1", tipo: "preta", char: "%" },
    { nota: "A1", tipo: "branca", char: "6" }, { nota: "A#1", tipo: "preta", char: "^" },
    { nota: "B1", tipo: "branca", char: "7" },
    // Oitava 2
    { nota: "C2", tipo: "branca", char: "8" }, { nota: "C#2", tipo: "preta", char: "*" },
    { nota: "D2", tipo: "branca", char: "9" }, { nota: "D#2", tipo: "preta", char: "(" },
    { nota: "E2", tipo: "branca", char: "0" },
    { nota: "F2", tipo: "branca", char: "q" }, { nota: "F#2", tipo: "preta", char: "Q" },
    { nota: "G2", tipo: "branca", char: "w" }, { nota: "G#2", tipo: "preta", char: "W" },
    { nota: "A2", tipo: "branca", char: "e" }, { nota: "A#2", tipo: "preta", char: "E" },
    { nota: "B2", tipo: "branca", char: "r" },
    // Oitava 3 (Oitava Central clássica)
    { nota: "C3", tipo: "branca", char: "t" }, { nota: "C#3", tipo: "preta", char: "T" },
    { nota: "D3", tipo: "branca", char: "y" }, { nota: "D#3", tipo: "preta", char: "Y" },
    { nota: "E3", tipo: "branca", char: "u" },
    { nota: "F3", tipo: "branca", char: "i" }, { nota: "F#3", tipo: "preta", char: "I" },
    { nota: "G3", tipo: "branca", char: "o" }, { nota: "G#3", tipo: "preta", char: "O" },
    { nota: "A3", tipo: "branca", char: "p" }, { nota: "A#3", tipo: "preta", char: "P" },
    { nota: "B3", tipo: "branca", char: "a" },
    // Oitava 4
    { nota: "C4", tipo: "branca", char: "s" }, { nota: "C#4", tipo: "preta", char: "S" },
    { nota: "D4", tipo: "branca", char: "d" }, { nota: "D#4", tipo: "preta", char: "D" },
    { nota: "E4", tipo: "branca", char: "f" },
    { nota: "F4", tipo: "branca", char: "g" }, { nota: "F#4", tipo: "preta", char: "G" },
    { nota: "G4", tipo: "branca", char: "h" }, { nota: "G#4", tipo: "preta", char: "H" },
    { nota: "A4", tipo: "branca", char: "j" }, { nota: "A#4", tipo: "preta", char: "J" },
    { nota: "B4", tipo: "branca", char: "k" },
    // Oitava 5
    { nota: "C5", tipo: "branca", char: "l" }, { nota: "C#5", tipo: "preta", char: "L" },
    { nota: "D5", tipo: "branca", char: "z" }, { nota: "D#5", tipo: "preta", char: "Z" },
    { nota: "E5", tipo: "branca", char: "x" },
    { nota: "F5", tipo: "branca", char: "c" }, { nota: "F#5", tipo: "preta", char: "C" },
    { nota: "G5", tipo: "branca", char: "v" }, { nota: "G#5", tipo: "preta", char: "V" },
    { nota: "A5", tipo: "branca", char: "b" }, { nota: "A#5", tipo: "preta", char: "B" },
    { nota: "B5", tipo: "branca", char: "n" },
    // Oitava 6, 7 e 8 superiores
    { nota: "C6", tipo: "branca", char: "m" }, { nota: "C#6", tipo: "preta" }, { nota: "D6", tipo: "branca" }, { nota: "D#6", tipo: "preta" }, { nota: "E6", tipo: "branca" }, { nota: "F6", tipo: "branca" }, { nota: "F#6", tipo: "preta" }, { nota: "G6", tipo: "branca" }, { nota: "G#6", tipo: "preta" }, { nota: "A6", tipo: "branca" }, { nota: "A#6", tipo: "preta" }, { nota: "B6", tipo: "branca" },
    { nota: "C7", tipo: "branca" }, { nota: "C#7", tipo: "preta" }, { nota: "D7", tipo: "branca" }, { nota: "D#7", tipo: "preta" }, { nota: "E7", tipo: "branca" }, { nota: "F7", tipo: "branca" }, { nota: "F#7", tipo: "preta" }, { nota: "G7", tipo: "branca" }, { nota: "G#7", tipo: "preta" }, { nota: "A7", tipo: "branca" }, { nota: "A#7", tipo: "preta" }, { nota: "B7", tipo: "branca" },
    { nota: "C8", tipo: "branca" }
  ];

  useEffect(() => {
    const initSampler = async () => {
      if (window.Tone) {
        samplerRef.current = new window.Tone.Sampler({
          urls: {
            A0: "A0.mp3", C1: "C1.mp3", "D#1": "Ds1.mp3", "F#1": "Fs1.mp3", A1: "A1.mp3",
            C2: "C2.mp3", "D#2": "Ds2.mp3", "F#2": "Fs2.mp3", A2: "A2.mp3",
            C3: "C3.mp3", "D#3": "Ds3.mp3", "F#3": "Fs3.mp3", A3: "A3.mp3",
            C4: "C4.mp3", "D#4": "Ds4.mp3", "F#4": "Fs4.mp3", A4: "A4.mp3",
            C5: "C5.mp3", "D#5": "Ds5.mp3", "F#5": "Fs5.mp3", A5: "A5.mp3",
            C6: "C6.mp3", "D#6": "Ds6.mp3", "F#6": "Fs6.mp3", A6: "A6.mp3",
            C7: "C7.mp3", "D#7": "Ds7.mp3", "F#7": "Fs7.mp3", A7: "A7.mp3", C8: "C8.mp3"
          },
          release: 1,
          baseUrl: "https://tonejs.github.io/audio/salamander/",
          onload: () => setSamplerReady(true)
        }).toDestination();
      }
    };
    initSampler();
  }, []);

  const playNote = (nota, element) => {
    if (window.Tone && samplerRef.current) {
      if (window.Tone.context.state !== 'running') window.Tone.start();
      samplerRef.current.triggerAttackRelease(nota, "1.5");
      element?.classList.add('ativa');
      keysActiveRef.current.add(nota);
    }
  };

  const stopNote = (element) => {
    element?.classList.remove('ativa');
  };

  const handleMouseDown = (nota, e) => {
    playNote(nota, e.currentTarget);
  };

  const handleMouseUp = (e) => {
    stopNote(e.currentTarget);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.repeat) return;
      const tecla = notas88.find(t => t.char === e.key);
      if (tecla) {
        const element = document.querySelector(`[data-nota="${tecla.nota}"]`);
        playNote(tecla.nota, element);
      }
    };

    const handleKeyUp = (e) => {
      const tecla = notas88.find(t => t.char === e.key);
      if (tecla) {
        const element = document.querySelector(`[data-nota="${tecla.nota}"]`);
        stopNote(element);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  let brancaIndex = 0;
  const teclaWidth = 28;

  return (
    <div className="App">
      <h1>PIANO VIRTUAL - 88 TECLAS</h1>
      <p>Clique nas teclas ou use o teclado do computador</p>
      {!samplerReady && <div className="loader">Carregando sons de piano...</div>}
      
      <div className="piano-scroll">
        <div className="teclado">
          {notas88.map((info, idx) => {
            const isWhite = info.tipo === 'branca';
            if (isWhite) brancaIndex++;
            
            return (
              <div
                key={idx}
                className={`tecla ${info.tipo}`}
                data-nota={info.nota}
                data-char={info.char || ''}
                onMouseDown={(e) => handleMouseDown(info.nota, e)}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                style={!isWhite ? { left: (brancaIndex * teclaWidth - 9) + 'px' } : {}}
              >
                <span className="label-nota">{info.nota}</span>
                <span className="label-teclado">{info.char || ''}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
