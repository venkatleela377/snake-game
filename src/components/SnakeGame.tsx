import { useCallback, useEffect, useRef, useState } from 'react';
import { GameState, Point, Direction } from '../types';
import { motion } from 'motion/react';
import { Trophy, RotateCw, Play, Pause } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;

export default function SnakeGame() {
  const [gameState, setGameState] = useState<GameState>({
    snake: [{ x: 10, y: 10 }],
    food: { x: 5, y: 5 },
    direction: 'RIGHT',
    score: 0,
    isGameOver: false,
    isPaused: true,
  });

  const [highScore, setHighScore] = useState(0);
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const generateFood = useCallback((snake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      if (!snake.some(p => p.x === newFood.x && p.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setGameState({
      snake: [{ x: 10, y: 10 }],
      food: generateFood([{ x: 10, y: 10 }]),
      direction: 'RIGHT',
      score: 0,
      isGameOver: false,
      isPaused: false,
    });
  };

  const moveSnake = useCallback(() => {
    if (gameState.isGameOver || gameState.isPaused) return;

    setGameState(prev => {
      const head = prev.snake[0];
      const newHead = { ...head };

      switch (prev.direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check wall collision
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        return { ...prev, isGameOver: true };
      }

      // Check self collision
      if (prev.snake.some(p => p.x === newHead.x && p.y === newHead.y)) {
        return { ...prev, isGameOver: true };
      }

      const newSnake = [newHead, ...prev.snake];
      let newFood = prev.food;
      let newScore = prev.score;

      // Check food collision
      if (newHead.x === prev.food.x && newHead.y === prev.food.y) {
        newScore += 10;
        newFood = generateFood(newSnake);
      } else {
        newSnake.pop();
      }

      return {
        ...prev,
        snake: newSnake,
        food: newFood,
        score: newScore,
      };
    });
  }, [gameState.isGameOver, gameState.isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setGameState(prev => {
        switch (e.key) {
          case 'ArrowUp': if (prev.direction !== 'DOWN') return { ...prev, direction: 'UP' }; break;
          case 'ArrowDown': if (prev.direction !== 'UP') return { ...prev, direction: 'DOWN' }; break;
          case 'ArrowLeft': if (prev.direction !== 'RIGHT') return { ...prev, direction: 'LEFT' }; break;
          case 'ArrowRight': if (prev.direction !== 'LEFT') return { ...prev, direction: 'RIGHT' }; break;
          case ' ': return { ...prev, isPaused: !prev.isPaused };
        }
        return prev;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const speed = Math.max(50, INITIAL_SPEED - gameState.score / 10 * SPEED_INCREMENT);
    
    const loop = (time: number) => {
      if (time - lastUpdateRef.current > speed) {
        moveSnake();
        lastUpdateRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(loop);
    };

    gameLoopRef.current = requestAnimationFrame(loop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake, gameState.score]);

  useEffect(() => {
    if (gameState.score > highScore) {
      setHighScore(gameState.score);
    }
  }, [gameState.score, highScore]);

  return (
    <div id="snake-game-container" className="flex flex-col items-center gap-6 w-full">
      
      <div className="flex justify-between md:justify-center gap-6 w-full font-mono text-[18px] font-bold">
        <div id="score-display" className="bg-neon-cyan/10 border border-neon-cyan px-4 py-1 rounded flex items-center shadow-[inset_0_0_10px_rgba(0,243,255,0.05)]">
          <span className="text-text-dim text-xs mr-2">SCORE</span>
          <span className="text-neon-green">{gameState.score.toString().padStart(5, '0')}</span>
        </div>
        <div id="high-score-display" className="bg-neon-cyan/10 border border-neon-cyan px-4 py-1 rounded flex items-center shadow-[inset_0_0_10px_rgba(0,243,255,0.05)]">
          <span className="text-text-dim text-xs mr-2">HIGH</span>
          <span className="text-neon-pink">{highScore.toString().padStart(5, '0')}</span>
        </div>
      </div>

      <div 
        id="game-board-grid"
        className="relative bg-black border-2 border-neon-cyan shadow-[0_0_30px_rgba(0,243,255,0.2)]"
        style={{ 
          width: GRID_SIZE * 22, 
          height: GRID_SIZE * 22,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
        }}
      >
        {gameState.snake.map((p, i) => (
          <motion.div
            key={`${p.x}-${p.y}-${i}`}
            className="w-full h-full rounded-[2px]"
            style={{
              gridColumnStart: p.x + 1,
              gridRowStart: p.y + 1,
              backgroundColor: i === 0 ? '#fff' : 'var(--color-neon-green)',
              boxShadow: i === 0 ? '0 0 15px #fff' : '0 0 10px var(--color-neon-green)',
              zIndex: 10 - i,
            }}
            initial={false}
            animate={{ scale: 1 }}
          />
        ))}

        <motion.div
          className="rounded-full"
          style={{
            gridColumnStart: gameState.food.x + 1,
            gridRowStart: gameState.food.y + 1,
            backgroundColor: 'var(--color-neon-pink)',
            boxShadow: '0 0 15px var(--color-neon-pink)',
            width: '100%',
            height: '100%',
            transform: 'scale(0.8)'
          }}
          animate={{
            scale: [0.8, 0.95, 0.8],
          }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
          }}
        />

        {gameState.isGameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-50 text-center p-4">
            <h2 className="text-3xl font-sans font-bold text-neon-pink mb-4 neon-text-glow">GAME OVER</h2>
            <button 
              id="restart-game-btn"
              onClick={resetGame}
              className="px-6 py-2 border border-neon-cyan text-neon-cyan bg-neon-cyan/10 hover:bg-neon-cyan hover:text-black transition-all flex items-center gap-2 group rounded shadow-[0_0_15px_rgba(0,243,255,0.2)] font-mono"
            >
              <RotateCw className="group-hover:rotate-180 transition-transform duration-500 w-4 h-4" />
              RESTART
            </button>
          </div>
        )}

        {gameState.isPaused && !gameState.isGameOver && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-[2px]">
            <button 
              id="resume-game-btn"
              onClick={() => setGameState(p => ({ ...p, isPaused: false }))}
              className="text-neon-cyan flex flex-col items-center gap-2"
            >
              <Play className="w-16 h-16 fill-neon-cyan drop-shadow-[0_0_15px_rgba(0,243,255,0.5)] transition-transform hover:scale-110" />
            </button>
          </div>
        )}
      </div>

      <div className="text-xs text-text-dim mt-2 uppercase tracking-[1px] font-sans">
        Use Arrow Keys to Navigate / Space to Pause
      </div>
    </div>
  );
}
