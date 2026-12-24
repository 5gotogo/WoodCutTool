function packSheets(parts, sheetLength, sheetWidth, kerf, allowRotate) {
  // Coordinates are in inches. Absorb conversion/subtraction noise only.
  const epsilon = 1e-9;
  const pieces = summarizeParts(parts)
    .filter((part) => part.width > 0)
    .sort((a, b) => {
      const areaDiff = (b.length * b.width) - (a.length * a.width);
      if (areaDiff) return areaDiff;
      const longDiff = Math.max(b.length, b.width) - Math.max(a.length, a.width);
      if (longDiff) return longDiff;
      return Math.min(b.length, b.width) - Math.min(a.length, a.width);
    });
  const sheets = [];

  const newSheet = () => ({
    freeRects: [{ x: 0, y: 0, w: sheetWidth, h: sheetLength }],
    placements: [],
    usedArea: 0
  });
  const orientationsFor = (piece) => {
    const orientations = [{ w: piece.width, h: piece.length, rotated: false }];
    if (allowRotate && piece.allowRotate !== false && piece.width !== piece.length) {
      orientations.push({ w: piece.length, h: piece.width, rotated: true });
    }
    return orientations;
  };
  const splitFreeRects = (freeRects, block) => {
    const next = [];
    const fragments = [];
    const addFragment = rect => {
      if (rect.w <= epsilon || rect.h <= epsilon) return;
      next.push(rect);
      fragments.push(rect);
    };
    freeRects.forEach((rect) => {
      const separated =
        block.x >= rect.x + rect.w ||
        block.x + block.w <= rect.x ||
        block.y >= rect.y + rect.h ||
        block.y + block.h <= rect.y;
      if (separated) {
        next.push(rect);
        return;
      }
      const rectRight = rect.x + rect.w;
      const rectBottom = rect.y + rect.h;
      const blockRight = block.x + block.w;
      const blockBottom = block.y + block.h;

      if (block.x > rect.x) addFragment({ x: rect.x, y: rect.y, w: block.x - rect.x, h: rect.h });
      if (blockRight < rectRight) addFragment({ x: blockRight, y: rect.y, w: rectRight - blockRight, h: rect.h });
      if (block.y > rect.y) addFragment({ x: rect.x, y: rect.y, w: rect.w, h: block.y - rect.y });
      if (blockBottom < rectBottom) addFragment({ x: rect.x, y: blockBottom, w: rect.w, h: rectBottom - blockBottom });
    });

    // Unchanged rectangles passed containment checks in the previous iteration.
    // Only new fragments need to be compared with every remaining rectangle.
    return next.filter(rect => {
      const candidates = fragments.includes(rect) ? next : fragments;
      for (const other of candidates) {
        if (rect !== other && rect.x >= other.x && rect.y >= other.y &&
            rect.x + rect.w <= other.x + other.w && rect.y + rect.h <= other.y + other.h) return false;
      }
      return true;
    });
  };
  const betterScore = (score, previous) => {
    for (let i = 0; i < score.length; i++) {
      if (score[i] !== previous[i]) return score[i] < previous[i];
    }
    return false; // Retain the first matching rectangle on an exact tie.
  };
  const findPlacement = (sheet, orientations) => {
    let best = null;
    for (const rect of sheet.freeRects) {
      if (best && rect.y > best.rect.y) continue;
      for (const o of orientations) {
        if (o.w > rect.w + epsilon || o.h > rect.h + epsilon) continue;
        const areaFit = rect.w * rect.h - o.w * o.h;
        const shortSideFit = Math.min(Math.abs(rect.w - o.w), Math.abs(rect.h - o.h));
        const longSideFit = Math.max(Math.abs(rect.w - o.w), Math.abs(rect.h - o.h));
        const score = [rect.y, rect.x, o.rotated ? 1 : 0, shortSideFit, areaFit, longSideFit];
        if (!best || betterScore(score, best.score)) best = { rect, orientation: o, score };
      }
    }
    return best;
  };
  const placeOnSheet = (sheet, piece, orientations) => {
    const best = findPlacement(sheet, orientations);
    if (!best) return false;
    const { rect, orientation } = best;
    const placement = {
      ...piece,
      x: rect.x,
      y: rect.y,
      w: orientation.w,
      h: orientation.h,
      rotated: orientation.rotated
    };
    const block = {
      x: rect.x,
      y: rect.y,
      w: Math.min(rect.w, orientation.w + kerf),
      h: Math.min(rect.h, orientation.h + kerf)
    };
    sheet.placements.push(placement);
    sheet.usedArea += orientation.w * orientation.h;
    sheet.freeRects = splitFreeRects(sheet.freeRects, block);
    return true;
  };

  const rejected = [];
  pieces.forEach((piece) => {
    const orientations = orientationsFor(piece);
    let placed = false;
    for (const sheet of sheets) {
      if (placeOnSheet(sheet, piece, orientations)) {
        placed = true;
        break;
      }
    }
    if (!placed) {
      const sheet = newSheet();
      if (placeOnSheet(sheet, piece, orientations)) sheets.push(sheet);
      else rejected.push(piece);
    }
  });

  sheets.forEach((sheet) => {
    sheet.placements.sort((a, b) => (a.y - b.y) || (a.x - b.x) || (b.w * b.h - a.w * a.h));
  });
  const sheetArea = sheetLength * sheetWidth;
  const usedArea = sheets.reduce((sum, sheet) => sum + sheet.usedArea, 0);
  const wastePercent = sheets.length ? ((sheets.length * sheetArea - usedArea) / (sheets.length * sheetArea)) * 100 : 0;
  return { sheets, rejected, usedArea, wastePercent };
}
