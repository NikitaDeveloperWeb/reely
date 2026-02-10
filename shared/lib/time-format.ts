// === Утилита: формат даты как на YouTube ===
export function formatDistanceToNow(date: Date | undefined): string {
  if (date) {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    if (minutes < 1) return 'только что';
    if (minutes < 60) return `${minutes} мин`;
    if (hours < 24) return `${hours} ч`;
    if (days < 7) return `${days} дн`;
    if (weeks < 4) return `${weeks} нед`;
    if (months < 12) return `${months} мес`;
    return `${years} г`;
  }
  return '';
}
