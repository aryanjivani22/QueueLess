import React, { useMemo } from 'react';

const GRID_SIZE = 21;

function isFinderCell(row, col) {
  const inTopLeft = row < 7 && col < 7;
  const inTopRight = row < 7 && col >= GRID_SIZE - 7;
  const inBottomLeft = row >= GRID_SIZE - 7 && col < 7;
  return inTopLeft || inTopRight || inBottomLeft;
}

function getFinderPatternValue(localRow, localCol) {
  if (localRow === 0 || localRow === 6 || localCol === 0 || localCol === 6) {
    return true;
  }
  if (localRow >= 2 && localRow <= 4 && localCol >= 2 && localCol <= 4) {
    return true;
  }
  return false;
}

/**
 * Deterministic crisp SVG QR code matrix for digital token check-in UI preview.
 */
export function TokenQrCode({ value = 'QUEUELESS-A-025', size = 148 }) {
  const modules = useMemo(() => {
    let seed = 0;
    for (let i = 0; i < value.length; i += 1) {
      seed = (seed * 31 + value.charCodeAt(i)) >>> 0;
    }

    const cells = [];
    for (let r = 0; r < GRID_SIZE; r += 1) {
      for (let c = 0; c < GRID_SIZE; c += 1) {
        let filled = false;

        if (r < 7 && c < 7) {
          filled = getFinderPatternValue(r, c);
        } else if (r < 7 && c >= GRID_SIZE - 7) {
          filled = getFinderPatternValue(r, c - (GRID_SIZE - 7));
        } else if (r >= GRID_SIZE - 7 && c < 7) {
          filled = getFinderPatternValue(r - (GRID_SIZE - 7), c);
        } else if (
          (r === 7 && (c <= 7 || c >= GRID_SIZE - 8)) ||
          (c === 7 && (r <= 7 || r >= GRID_SIZE - 8)) ||
          (r === GRID_SIZE - 8 && c <= 7) ||
          (c === GRID_SIZE - 8 && r <= 7)
        ) {
          filled = false;
        } else {
          const hash = ((seed ^ (r * 73856093) ^ (c * 19349663)) >>> 0) % 11;
          filled = hash < 5;
        }

        if (filled && !isFinderCell(r, c)) {
          cells.push({ r, c });
        } else if (filled) {
          cells.push({ r, c });
        }
      }
    }
    return cells;
  }, [value]);

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${GRID_SIZE} ${GRID_SIZE}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Check-in QR code for ${value}`}
      style={{ borderRadius: '10px', background: '#FFFFFF' }}
    >
      <rect width={GRID_SIZE} height={GRID_SIZE} fill="#FFFFFF" />
      {modules.map(({ r, c }) => (
        <rect
          key={`${r}-${c}`}
          x={c}
          y={r}
          width={0.92}
          height={0.92}
          rx={0.18}
          fill="#0F172A"
        />
      ))}
    </svg>
  );
}
