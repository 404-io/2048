interface TileStyle {
  background: string;
  color: string;
}

const TILE_COLORS: Record<number, TileStyle> = {
  2:    { background: '#fff3e6', color: '#000000' }, 
  4:    { background: '#ffe0b2', color: '#0f0700' }, 
  8:    { background: '#ffb74d', color: '#fff9f2' }, 
  16:   { background: '#ff8a65', color: '#ffffff' }, 
  32:   { background: '#f4511e', color: '#ffffff' }, 
  64:   { background: '#d81b60', color: '#ffffff' }, 
  128:  { background: '#8e24aa', color: '#ffffff' }, 
  256:  { background: '#5e35b1', color: '#ffffff' }, 
  512:  { background: '#3949ab', color: '#ffffff' }, 
  1024: { background: '#1a237e', color: '#ffd54f' }, 
  2048: { background: '#ffd54f', color: '#1a237e' }, 
};

const DEFAULT_TILE_STYLE: TileStyle = { background: '#e6edff', color: '#6879aa' };

interface TileProps {
  value: number;
  isMerged: boolean;
}

function Tile({ value, isMerged }: TileProps) {
  if (value === 0) return <div className="cell" />;

  const style = TILE_COLORS[value] ?? DEFAULT_TILE_STYLE;
  const fontSize: string = value >= 1024 ? '20px' : value >= 128 ? '24px' : '28px';

  return (
    <div
      className={`cell tile${isMerged ? ' tile--merged' : ''}`}
      style={{
        backgroundColor: style.background,
        color: style.color,
        fontSize,
      }}
    >
      {value}
    </div>
  );
}

export default Tile;
