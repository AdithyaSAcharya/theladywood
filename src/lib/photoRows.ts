/**
 * Splits photos, in order, into rows for a justified layout: each row fills
 * the full width at one height, so no photo is cropped. A row's height is
 * width ÷ (sum of its aspect ratios), so rows aim for a sum near `target`.
 * No photo in a shared row gets less than `minShare` of the width, so a row
 * of narrow portraits never shrinks them to thumbnails.
 *
 * Returns the photo indexes of each row.
 */
export function packRows(aspects: number[], target = 2.6, minShare = 0.2): number[][] {
  const count = aspects.length;
  // best[i]: the lowest cost of laying out the first i photos, and where its last row starts.
  const best: { cost: number; start: number }[] = [{ cost: 0, start: 0 }];

  for (let end = 1; end <= count; end++) {
    best[end] = { cost: Infinity, start: end - 1 };
    for (let start = 0; start < end; start++) {
      const row = aspects.slice(start, end);
      const sum = row.reduce((total, aspect) => total + aspect, 0);
      if (row.length > 1 && Math.min(...row) / sum < minShare) continue;
      // Measured as a ratio, so a row twice too tall costs as much as one twice too short.
      const cost = best[start].cost + Math.log(sum / target) ** 2;
      // On a near tie the earlier split wins, so a lone photo leads its show rather than trailing it.
      if (cost < best[end].cost - 0.01) best[end] = { cost, start };
    }
  }

  const rows: number[][] = [];
  for (let end = count; end > 0; end = best[end].start) {
    const start = best[end].start;
    rows.unshift(Array.from({ length: end - start }, (_, offset) => start + offset));
  }
  return rows;
}
