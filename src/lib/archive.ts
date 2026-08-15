export type ArchiveMonth = { month: number; count: number };
export type ArchiveYear = { year: number; count: number; months: ArchiveMonth[] };

export function buildArchive(dates: string[]): ArchiveYear[] {
  const map = new Map<number, Map<number, number>>();

  for (const d of dates) {
    const date = new Date(d);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    if (!map.has(year)) map.set(year, new Map());
    const monthMap = map.get(year)!;
    monthMap.set(month, (monthMap.get(month) ?? 0) + 1);
  }

  const years: ArchiveYear[] = [];
  for (const [year, monthMap] of map) {
    const months = [...monthMap.entries()]
      .sort((a, b) => b[0] - a[0])
      .map(([month, count]) => ({ month, count }));
    const count = months.reduce((sum, m) => sum + m.count, 0);
    years.push({ year, count, months });
  }

  return years.sort((a, b) => b.year - a.year);
}

export const monthNamesBn = [
  "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
  "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর",
];
export const monthNamesEn = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];