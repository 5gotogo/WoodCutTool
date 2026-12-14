function drawSheet(canvas, sheets, sheetLength, sheetWidth) {
  if (!canvas || !sheets.length) return;
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = Math.max(360, Math.min(560, width * 0.92));
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  const sheet = sheets[0];
  const pad = 18;
  const scale = Math.min((width - pad * 2) / sheetWidth, (height - pad * 2) / sheetLength);
  const originX = (width - sheetWidth * scale) / 2;
  const originY = (height - sheetLength * scale) / 2;

  ctx.shadowColor = "rgba(25, 42, 70, 0.16)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = "#fff2c8";
  ctx.strokeStyle = "#8b5a20";
  ctx.lineWidth = 3;
  ctx.fillRect(originX, originY, sheetWidth * scale, sheetLength * scale);
  ctx.shadowColor = "transparent";
  ctx.strokeRect(originX, originY, sheetWidth * scale, sheetLength * scale);

  const colors = ["#2f80ed", "#f5a623", "#ff6b3d", "#25c46a", "#9b51e0", "#21b8c7", "#e94f86", "#7fdb6a"];
  sheet.placements.forEach((part, index) => {
    const x = originX + part.x * scale;
    const y = originY + part.y * scale;
    const w = part.w * scale;
    const h = part.h * scale;
    ctx.fillStyle = colors[index % colors.length];
    ctx.globalAlpha = 0.98;
    ctx.fillRect(x, y, w, h);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    if (w > 36 && h > 26) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
      ctx.beginPath();
      ctx.arc(x + 17, y + 17, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = colors[index % colors.length];
      ctx.font = "700 13px system-ui";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(index + 1), x + 17, y + 17);
      if (w > 70 && h > 48) {
        ctx.fillStyle = "#ffffff";
        ctx.font = "800 13px system-ui";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const label = part.label.length > 14 ? `${part.label.slice(0, 13)}...` : part.label;
        ctx.fillText(label, x + w / 2, y + h / 2 + 8);
      }
      ctx.textAlign = "start";
      ctx.textBaseline = "alphabetic";
    }
  });
}
