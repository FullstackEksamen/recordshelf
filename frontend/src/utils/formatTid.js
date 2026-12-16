export const formatTid = (sek) => {
  const minutter = Math.floor(sek / 60);
  const sekunder = sek % 60;
  return `${minutter}:${sekunder.toString().padStart(2, "0")}`;
};
