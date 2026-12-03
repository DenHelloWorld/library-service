export function toTimestamp(date: Date): Date {
  const millis = date.getTime();
  return {
    seconds: Math.floor(millis / 1000),
    nanos: (millis % 1000) * 1e6,
  } as unknown as Date;
}
