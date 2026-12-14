function packSheets(parts, sheetLength, sheetWidth, kerf, allowRotate) {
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
    const orientations = allowRotate && piece.allowRotate !== false
      ? [
          { w: piece.width, h: piece.length, rotated: false },
          { w: piece.length, h: piece.width, rotated: true }
        ]
      : [{ w: piece.width, h: piece.length, rotated: false }];
    return orientations.filter((o, index, list) =>
      index === list.findIndex((candidate) => candidate.w === o.w && candidate.h === o.h)
    );
  };
  const splitFreeRects = (freeRects, block) => {
    const next = [];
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

      if (block.x > rect.x) next.push({ x: rect.x, y: rect.y, w: block.x - rect.x, h: rect.h });
      if (blockRight < rectRight) next.push({ x: blockRight, y: rect.y, w: rectRight - blockRight, h: rect.h });
      if (block.y > rect.y) next.push({ x: rect.x, y: rect.y, w: rect.w, h: block.y - rect.y });
      if (blockBottom < rectBottom) next.push({ x: rect.x, y: blockBottom, w: rect.w, h: rectBottom - blockBottom });
    });

    return next
      .filter((rect) => rect.w > 0.01 && rect.h > 0.01)
      .filter((rect, index, list) => !list.some((other, otherIndex) =>
        otherIndex !== index &&
        rect.x >= other.x &&
        rect.y >= other.y &&
        rect.x + rect.w <= other.x + other.w &&
        rect.y + rect.h <= other.y + other.h
      ));
  };
  const findPlacement = (sheet, piece) => {
    let best = null;
    sheet.freeRects.forEach((rect, rectIndex) => {
      orientationsFor(piece).forEach((o) => {
        if (o.w > rect.w || o.h > rect.h) return;
        const areaFit = rect.w * rect.h - o.w * o.h;
        const shortSideFit = Math.min(Math.abs(rect.w - o.w), Math.abs(rect.h - o.h));
        const longSideFit = Math.max(Math.abs(rect.w - o.w), Math.abs(rect.h - o.h));
        const score = [rect.y, rect.x, o.rotated ? 1 : 0, shortSideFit, areaFit, longSideFit];
        if (!best || score.some((value, index) => value < best.score[index] && score.slice(0, index).every((prior, priorIndex) => prior === best.score[priorIndex]))) {
          best = { rect, rectIndex, orientation: o, score };
        }
      });
    });
    return best;
  };
  const placeOnSheet = (sheet, piece) => {
    const best = findPlacement(sheet, piece);
    if (!best) return false;
    const { rect, orientation } = best;
    const spacingW = orientation.w >= rect.w - 0.01 ? 0 : kerf;
    const spacingH = orientation.h >= rect.h - 0.01 ? 0 : kerf;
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
      w: Math.min(rect.w, orientation.w + spacingW),
      h: Math.min(rect.h, orientation.h + spacingH)
    };
    sheet.placements.push(placement);
    sheet.usedArea += orientation.w * orientation.h;
    sheet.freeRects = splitFreeRects(sheet.freeRects, block);
    return true;
  };

  const rejected = [];
  pieces.forEach((piece) => {
    const fits = allowRotate && piece.allowRotate !== false
      ? (piece.width <= sheetWidth && piece.length <= sheetLength) || (piece.length <= sheetWidth && piece.width <= sheetLength)
      : piece.width <= sheetWidth && piece.length <= sheetLength;
    if (!fits) {
      rejected.push(piece);
      return;
    }
    let placed = false;
    for (const sheet of sheets) {
      if (placeOnSheet(sheet, piece)) {
        placed = true;
        break;
      }
    }
    if (!placed) {
      const sheet = newSheet();
      placeOnSheet(sheet, piece);
      sheets.push(sheet);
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
