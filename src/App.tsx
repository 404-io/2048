import { useEffect, useState } from 'react';
import './App.css';
import Board from './components/Board';
import {
  type Board as BoardType,
  type MoveResult,
  addRandomTile,
  boardsEqual,
  createInitialBoard,
  isGameOver,
  moveDown,
  moveLeft,
  moveRight,
  moveUp,
} from './utils/gameLogic';

function App() {
  const [board, setBoard] = useState(() => createInitialBoard());
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [mergedCells, setMergedCells] = useState<Set<string>>(new Set());
  const [mergeToken, setMergeToken] = useState(0);

  useEffect(() => {
    const moves: Record<string, (nextBoard: BoardType) => MoveResult> = {
      ArrowLeft: moveLeft,
      ArrowRight: moveRight,
      ArrowUp: moveUp,
      ArrowDown: moveDown,
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (gameOver || !moves[event.key]) return;
      event.preventDefault();
      const result = moves[event.key](board);
      if (boardsEqual(board, result.board)) return;

      const newBoard = addRandomTile(result.board);
      setBoard(newBoard);
      setScore(previous => previous + result.gained);
      setMergedCells(new Set(result.merged.map(({ r, c }) => `${r}-${c}`)));
      setMergeToken(previous => previous + 1);
      if (isGameOver(newBoard)) setGameOver(true);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [board, gameOver]);

  const handleRestart = () => {
    setBoard(createInitialBoard());
    setScore(0);
    setGameOver(false);
    setMergedCells(new Set());
  };

  return (
    <main className="game-container">
      <header className="game-header">
        <h1>2048</h1>
        <div className="score-box" aria-label={`スコア ${score}`}>
          <div className="score-label">SCORE</div>
          <div>{score}</div>
        </div>
      </header>
      <div className="board-wrapper">
        <Board board={board} mergedCells={mergedCells} mergeToken={mergeToken} />
        {gameOver && <div className="game-over"><p>ゲームオーバー</p></div>}
      </div>
      <div className="controls">
        <span className="hint">矢印キーで動かす</span>
        <button onClick={handleRestart}>リスタート</button>
      </div>
    </main>
  );
}

export default App;
