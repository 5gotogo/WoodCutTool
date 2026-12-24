function optimizeLinearCuts(parts, boardLength, boardWidth, kerf) {
  const allPieces = summarizeParts(parts);
  const pieces = allPieces
    .filter((part) => (part.width <= boardWidth || boardWidth <= 0) && part.length + kerf <= boardLength)
    .sort((a, b) => b.length - a.length);
  const rejected = allPieces.filter((part) => (boardWidth > 0 && part.width > boardWidth) || part.length + kerf > boardLength);
  const boards = [];

  // Equal lengths are consecutive. Earlier boards that already failed this
  // cut cannot regain space. Restart from the first board for shorter cuts.
  let previousLength = 0, firstCandidate = 0;
  pieces.forEach((piece) => {
    const cutLength = piece.length + kerf;
    if (cutLength !== previousLength) firstCandidate = 0;
    previousLength = cutLength;
    while (firstCandidate < boards.length && boards[firstCandidate].remaining < cutLength) firstCandidate++;
    const board = boards[firstCandidate];
    if (board) {
      board.cuts.push(piece);
      board.used += piece.length;
      board.kerf += kerf;
      board.remaining -= cutLength;
    } else {
      boards.push({
        cuts: [piece],
        used: piece.length,
        kerf,
        remaining: boardLength - cutLength
      });
    }
  });

  const totalBoardLength = boards.length * boardLength;
  const usedLength = boards.reduce((sum, board) => sum + board.used, 0);
  const kerfLoss = boards.reduce((sum, board) => sum + board.kerf, 0);
  const wasteLength = Math.max(0, totalBoardLength - usedLength - kerfLoss);
  const wastePercent = totalBoardLength > 0 ? (wasteLength / totalBoardLength) * 100 : 0;
  return { boards, rejected, usedLength, kerfLoss, wasteLength, wastePercent };
}
