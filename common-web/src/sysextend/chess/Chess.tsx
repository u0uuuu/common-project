import { useCallback, useEffect, useRef, useState } from "react";
import ZhChess from "zh-chess";

type Side = "RED" | "BLACK";

interface ChessMove {
  index: number;
  side: Side;
  notation: string;
}

const moves: ChessMove[] = [
  { index: 1, side: "RED", notation: "炮2平5" },
  { index: 2, side: "BLACK", notation: "马8进7" },
  { index: 3, side: "RED", notation: "马2进3" },
  { index: 4, side: "BLACK", notation: "车9进1" },
  { index: 5, side: "RED", notation: "车1平2" },
  { index: 6, side: "BLACK", notation: "卒7进1" },
  { index: 7, side: "RED", notation: "马8进7" },
  { index: 8, side: "BLACK", notation: "马2进3" },
];

export function Chess() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<ZhChess | null>(null);

  /**
   * positions[0] = 初始局面
   * positions[1] = 第1步之后
   * positions[2] = 第2步之后
   * ...
   */
  const [positions, setPositions] = useState<string[]>([]);

  /**
   * 当前已经走到第几步
   *
   * 0 = 初始局面
   * 1 = 第1步之后
   * 2 = 第2步之后
   */
  const [currentIndex, setCurrentIndex] = useState(0);

  const [playing, setPlaying] = useState(false);

  const [speed, setSpeed] = useState(1000);

  /**
   * 初始化棋盘
   */
  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      return;
    }

    const game = new ZhChess({
      ctx,
      gameWidth: 600,
      gameHeight: 600,
      duration: 300,
    });

    game.gameStart("RED");

    gameRef.current = game;

    // 保存初始局面
    const initialPosition = game.getCurrentPenCode("RED");

    setPositions([initialPosition]);

    return () => {
      gameRef.current = null;
    };
  }, []);

  /**
   * 执行某一步棋
   */
  const executeMove = useCallback(async (index: number) => {
    const game = gameRef.current;

    if (!game) {
      return false;
    }

    if (index < 0 || index >= moves.length) {
      return false;
    }

    const move = moves[index];

    const result = await game.moveStrAsync(move.notation, move.side, true);

    if (!result.flag) {
      console.error(`第 ${move.index} 步执行失败：`, result.message);

      return false;
    }

    /**
     * move执行完成之后，
     * 当前轮到另一方。
     */
    const nextSide: Side = move.side === "RED" ? "BLACK" : "RED";

    /**
     * 保存当前局面
     */
    const position = game.getCurrentPenCode(nextSide);

    setPositions((prev) => {
      const next = [...prev];

      next[index + 1] = position;

      return next;
    });

    setCurrentIndex(index + 1);

    return true;
  }, []);

  /**
   * 下一步
   */
  const nextMove = useCallback(() => {
    if (currentIndex >= moves.length) {
      return;
    }

    executeMove(currentIndex);
  }, [currentIndex, executeMove]);

  /**
   * 上一步
   */
  const previousMove = useCallback(() => {
    const game = gameRef.current;

    if (!game) {
      return;
    }

    if (currentIndex <= 0) {
      return;
    }

    const targetIndex = currentIndex - 1;

    const position = positions[targetIndex];

    if (!position) {
      return;
    }

    game.setPenCodeList(position);

    setCurrentIndex(targetIndex);
  }, [currentIndex, positions]);

  /**
   * 跳转到指定步骤
   */
  const jumpTo = useCallback(
    (index: number) => {
      const game = gameRef.current;

      if (!game) {
        return;
      }

      if (index < 0 || index > moves.length) {
        return;
      }

      const position = positions[index];

      if (!position) {
        return;
      }

      game.setPenCodeList(position);

      setCurrentIndex(index);
    },
    [positions],
  );

  /**
   * 自动播放
   */
  useEffect(() => {
    if (!playing) {
      return;
    }

    if (currentIndex >= moves.length) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPlaying(false);
      return;
    }

    const timer = window.setTimeout(() => {
      executeMove(currentIndex);
    }, speed);

    return () => {
      window.clearTimeout(timer);
    };
  }, [playing, currentIndex, speed, executeMove]);

  /**
   * 重新开始
   */
  const restart = useCallback(() => {
    const game = gameRef.current;

    if (!game) {
      return;
    }

    const initialPosition = positions[0];

    if (!initialPosition) {
      return;
    }

    setPlaying(false);

    game.setPenCodeList(initialPosition);

    setCurrentIndex(0);
  }, [positions]);

  return (
    <div
      style={{
        display: "flex",
        gap: 24,
        padding: 24,
      }}
    >
      <div>
        <canvas
          ref={canvasRef}
          width={600}
          height={600}
          style={{
            display: "block",
            width: 600,
            height: 600,
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginTop: 16,
          }}
        >
          <button onClick={restart} disabled={currentIndex === 0}>
            开始
          </button>

          <button onClick={previousMove} disabled={currentIndex === 0}>
            上一步
          </button>

          {!playing ? (
            <button
              onClick={() => setPlaying(true)}
              disabled={currentIndex >= moves.length}
            >
              播放
            </button>
          ) : (
            <button onClick={() => setPlaying(false)}>暂停</button>
          )}

          <button onClick={nextMove} disabled={currentIndex >= moves.length}>
            下一步
          </button>

          <button
            onClick={() => {
              const lastPosition = positions[moves.length];

              if (!lastPosition) {
                return;
              }

              gameRef.current?.setPenCodeList(lastPosition);

              setPlaying(false);
              setCurrentIndex(moves.length);
            }}
            disabled={currentIndex >= moves.length}
          >
            结束
          </button>

          <select
            value={speed}
            onChange={(event) => setSpeed(Number(event.target.value))}
          >
            <option value={2000}>0.5x</option>
            <option value={1000}>1x</option>
            <option value={500}>2x</option>
            <option value={250}>4x</option>
          </select>

          <span>
            {currentIndex} / {moves.length}
          </span>
        </div>
      </div>

      <div
        style={{
          width: 300,
          border: "1px solid #ddd",
          borderRadius: 6,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "12px 16px",
            borderBottom: "1px solid #ddd",
            fontWeight: 600,
          }}
        >
          棋谱
        </div>

        {moves.map((move, index) => {
          const positionIndex = index + 1;

          const active = currentIndex === positionIndex;

          /**
           * 注意：
           *
           * 这里访问的是 state：
           *
           * positions
           *
           * 而不是：
           *
           * positionsRef.current
           *
           * 因此不会触发 React 的 ref render 警告。
           */
          const available = Boolean(positions[positionIndex]);

          return (
            <button
              key={move.index}
              onClick={() => jumpTo(positionIndex)}
              disabled={!available}
              style={{
                display: "block",
                width: "100%",
                padding: "10px 16px",
                border: 0,
                borderBottom: "1px solid #eee",
                background: active ? "#e6f4ff" : "transparent",
                textAlign: "left",
                cursor: available ? "pointer" : "not-allowed",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: 40,
                }}
              >
                {move.index}.
              </span>

              <span
                style={{
                  display: "inline-block",
                  width: 70,
                }}
              >
                {move.side === "RED" ? "红" : "黑"}
              </span>

              <span>{move.notation}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
