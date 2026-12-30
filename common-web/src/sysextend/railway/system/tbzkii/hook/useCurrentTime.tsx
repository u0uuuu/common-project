import { useState, useEffect } from 'react';

function useCurrentTime(refreshRate = 1000) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    // 设置定时器，每隔一段时间更新一次状态
    const timer = setInterval(() => {
      setNow(new Date());
    }, refreshRate);

    // 关键：在组件卸载时清除定时器，防止内存泄漏
    return () => clearInterval(timer);
  }, [refreshRate]);

  const format = (date: Date) => {
    const pad = (n: number) => String(n).padStart(2, "0");
    return (
      `${date.getFullYear()}年${pad(date.getMonth() + 1)}月${pad(
        date.getDate()
      )}日 ` +
      `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
        date.getSeconds()
      )}`
    );
  };

  return format(now);
}

export default useCurrentTime;