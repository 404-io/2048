import Tile from './Tile';

type Board = number[][];

interface BoardProps {
  board: Board;
  mergedCells: Set<string>;
  mergeToken: number;
}

function Board({ board, mergedCells, mergeToken }: BoardProps) {
  return (
    <div className="board">
      {board.map((row, rowIndex) =>
        row.map((value, colIndex) => (
          <Tile
            key={`${rowIndex}-${colIndex}-${mergedCells.has(`${rowIndex}-${colIndex}`) ? mergeToken : 'steady'}`}
            value={value}
            isMerged={mergedCells.has(`${rowIndex}-${colIndex}`)}
          />
        ))
      )}
    </div>
  );
}

export default Board;
