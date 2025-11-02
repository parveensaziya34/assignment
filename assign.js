/**
 *
 * @param {Array<[number, number]>} ranges 
 * @param {number} threshold 
 * @returns {Array<[number, number]>} 
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!ranges || ranges.length === 0) return [];

  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);

  const merged = [];
  let current = sorted[0];

  for (let i = 1; i < sorted.length; i++) {
    const next = sorted[i];

    const currentEnd = current[1];
    const nextStart = next[0];

    if (nextStart <= currentEnd + threshold) {
      current[1] = Math.max(currentEnd, next[1]);
    } else {
      merged.push(current);
      current = next;
    }
  }

  merged.push(current);

  return merged;
};

module.exports = {
  mergeTimeRanges
};
