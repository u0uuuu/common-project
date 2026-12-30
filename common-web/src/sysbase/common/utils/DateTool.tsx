import dayjs from "dayjs";

export function transformDates(obj: unknown): unknown {
  if (obj == null) {
    return obj;
  }

  if (dayjs.isDayjs(obj)) {
    return obj.format("YYYY-MM-DD HH:mm:ss");
  }

  if (Array.isArray(obj)) {
    return obj.map(transformDates);
  }

  if (typeof obj === "object") {
    const result: Record<string, unknown> = {};

    Object.keys(obj).forEach((key) => {
      result[key] = transformDates(obj[key as keyof object]);
    });

    return result;
  }

  return obj;
}
