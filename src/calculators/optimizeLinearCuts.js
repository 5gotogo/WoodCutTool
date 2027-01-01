function optimizeLinearCuts(parts, boardLength, boardWidth, kerf) {
  const allPieces = summarizeParts(parts);
  const tolerance = boardLength * 1e-12;
  const pieces = allPieces
    .filter((part) => (part.width <= boardWidth || boardWidth <= 0) && part.length + kerf <= boardLength + tolerance)
    .sort((a, b) => b.length - a.length);
  const rejected = allPieces.filter((part) => (boardWidth > 0 && part.width > boardWidth) || part.length + kerf > boardLength + tolerance);
  let boards = [];
  const emptyBoard = () => ({ cuts: [], used: 0, kerf: 0, remaining: boardLength });
  function place(board, piece) {
    board.cuts.push(piece);
    board.used += piece.length;
    board.kerf += kerf;
    board.remaining -= piece.length + kerf;
  }

  // Equal lengths are consecutive. Earlier boards that already failed this
  // cut cannot regain space. Restart from the first board for shorter cuts.
  let previousLength = 0, firstCandidate = 0;
  pieces.forEach((piece) => {
    const cutLength = piece.length + kerf;
    if (cutLength !== previousLength) firstCandidate = 0;
    previousLength = cutLength;
    while (firstCandidate < boards.length && boards[firstCandidate].remaining + tolerance < cutLength) firstCandidate++;
    if (!boards[firstCandidate]) boards.push(emptyBoard());
    place(boards[firstCandidate], piece);
  });

  // A first-fit pass can strand one short piece. On small jobs, try one
  // fewer board by assigning each cut to the board with most room left.
  // Keep the original drawing unless the entire alternative fits.
  if (!rejected.length && pieces.length <= 250 && boards.length > 1) {
    const target = boards.length - 1;
    const required = pieces.reduce((sum, part) => sum + part.length + kerf, 0);
    if (required <= target * (boardLength + tolerance)) {
      const candidate = Array.from({ length: target }, emptyBoard);
      const fits = pieces.every(piece => {
        const board = candidate.reduce((a, b) => a.remaining >= b.remaining ? a : b);
        if (board.remaining + tolerance < piece.length + kerf) return false;
        place(board, piece);
        return true;
      });
      if (fits) boards = candidate;
    }
  }

  const totalBoardLength = boards.length * boardLength;
  const usedLength = boards.reduce((sum, board) => sum + board.used, 0);
  const kerfLoss = boards.reduce((sum, board) => sum + board.kerf, 0);
  const wasteLength = Math.max(0, totalBoardLength - usedLength - kerfLoss);
  const wastePercent = totalBoardLength > 0 ? (wasteLength / totalBoardLength) * 100 : 0;
  return { boards, rejected, usedLength, kerfLoss, wasteLength, wastePercent };
}
