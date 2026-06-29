export const formatLogDate = (): string => {
  const now = new Date();
  const YYYY = now.getFullYear();
  const MM = String(now.getMonth() + 1).padStart(2, "0");
  const DD = String(now.getDate()).padStart(2, "0");
  const HH = String(now.getHours()).padStart(2, "0");
  const MI = String(now.getMinutes()).padStart(2, "0");
  const SS = String(now.getSeconds()).padStart(2, "0");
  const MMM = String(now.getMilliseconds()).padStart(3, "0");

  return `${YYYY}-${MM}-${DD} ${HH}:${MI}:${SS},${MMM}`;
};
