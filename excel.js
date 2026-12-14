'use strict';
/* كتابة التقارير كملف Excel من البيانات المنظّمة (تعمل على الكمبيوتر وعلى الموبايل) */
const isNode = typeof module !== 'undefined' && typeof require === 'function' && typeof window === 'undefined';
const path = isNode ? require('path') : null;
const ExcelJS = isNode ? require('exceljs') : window.ExcelJS;
const fs = isNode ? require('fs') : null;

const MONEY = '#,##0.00;-#,##0.00';
const FONT = 'Arial';
const thin = { style: 'thin', color: { argb: 'FFBDBDBD' } };
const border = { top: thin, left: thin, bottom: thin, right: thin };

async function write(rep, file, opts) {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'TRE CHIC INTERIORS';
  wb.created = new Date();
  const ws = wb.addWorksheet('التقرير', {
    views: [{ rightToLeft: true, showGridLines: false }],
    pageSetup: { paperSize: 9, orientation: 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 0, margins: { left: 0.4, right: 0.4, top: 0.5, bottom: 0.5, header: 0.2, footer: 0.2 } }
  });

  // أقصى عدد أعمدة في الجداول
  const maxCols = Math.max(2, ...rep.blocks.filter((b) => b.type === 'table').map((b) => b.columns.length));
  // عرض الأعمدة: من أول جدول بعدد الأعمدة الأقصى
  const ref = rep.blocks.find((b) => b.type === 'table' && b.columns.length === maxCols);
  for (let i = 0; i < maxCols; i++) {
    const w = ref ? ref.columns[i].w : 100 / maxCols;
    ws.getColumn(i + 1).width = Math.max(8, Math.round(w * 1.1));
  }

  let row = 1;
  if (opts.showLogo && (opts.logoB64 || (opts.logo && fs && fs.existsSync(opts.logo)))) {
    const img = opts.logoB64 ? wb.addImage({ base64: opts.logoB64, extension: 'png' }) : wb.addImage({ filename: opts.logo, extension: 'png' });
    ws.addImage(img, { tl: { col: maxCols - 3 < 0 ? 0 : maxCols - 3, row: 0.2 }, ext: { width: 210, height: 36 } });
    ws.getRow(1).height = 22; ws.getRow(2).height = 16;
    row = 3;
  }

  const merge = (r, text, style) => {
    ws.mergeCells(r, 1, r, maxCols);
    const c = ws.getCell(r, 1);
    c.value = text;
    c.alignment = { horizontal: 'center', vertical: 'middle', wrapText: true, readingOrder: 'rtl' };
    c.font = Object.assign({ name: FONT, size: 11 }, style || {});
  };

  merge(row++, rep.title, { size: 15, bold: true });
  merge(row++, rep.subtitle, { size: 11, color: { argb: 'FF444444' } });
  merge(row++, 'التاريخ: ' + rep.date, { size: 10, color: { argb: 'FF666666' } });
  row++;

  for (const b of rep.blocks) {
    if (b.type === 'table') {
      ws.mergeCells(row, 1, row, maxCols);
      const t = ws.getCell(row, 1);
      t.value = b.title;
      t.font = { name: FONT, size: 12, bold: true };
      t.alignment = { horizontal: 'right', readingOrder: 'rtl' };
      row++;
      const n = b.columns.length;
      // رأس الجدول
      b.columns.forEach((c, i) => {
        const cell = ws.getCell(row, colIndex(i, n, maxCols));
        cell.value = c.label;
        cell.font = { name: FONT, bold: true, size: 10 };
        cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF2F2F2' } };
        cell.border = border;
        cell.alignment = { horizontal: c.money ? 'left' : 'right', vertical: 'middle', readingOrder: 'rtl' };
      });
      mergeGap(ws, row, n, maxCols);
      row++;
      for (const r of b.rows) {
        const cells = Array.isArray(r) ? r : r.cells;
        cells.forEach((v, i) => {
          const c = b.columns[i];
          const cell = ws.getCell(row, colIndex(i, n, maxCols));
          if (c.money) { cell.value = Math.round(v || 0) / 100; cell.numFmt = MONEY; cell.alignment = { horizontal: 'left' }; }
          else { cell.value = v === '' || v == null ? '' : v; cell.alignment = { horizontal: c.label === 'م' ? 'center' : 'right', vertical: 'top', wrapText: true, readingOrder: 'rtl' }; }
          cell.font = { name: FONT, size: 10, bold: !!r.subtotal };
          cell.border = border;
          if (r.subtotal) cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF7F7F7' } };
        });
        mergeGap(ws, row, n, maxCols);
        row++;
      }
      // الإجمالي
      ws.mergeCells(row, 1, row, maxCols - 1);
      const tl = ws.getCell(row, 1);
      tl.value = b.totalLabel; tl.font = { name: FONT, bold: true, size: 10 }; tl.alignment = { horizontal: 'right', readingOrder: 'rtl' };
      tl.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFAFAFA' } }; tl.border = border;
      const tv = ws.getCell(row, maxCols);
      tv.value = Math.round(b.total || 0) / 100; tv.numFmt = MONEY; tv.font = { name: FONT, bold: true, size: 10 }; tv.border = border;
      tv.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFAFAFA' } };
      row += 2;
    } else if (b.type === 'summary') {
      for (const l of b.lines) {
        ws.mergeCells(row, 1, row, maxCols - 1);
        const a = ws.getCell(row, 1);
        a.value = l.label; a.font = { name: FONT, size: 11, bold: !!l.bold }; a.alignment = { horizontal: 'right', readingOrder: 'rtl' };
        const v = ws.getCell(row, maxCols);
        v.value = Math.round(l.value || 0) / 100; v.numFmt = MONEY; v.font = { name: FONT, size: 11, bold: !!l.bold };
        const bd = { bottom: { style: l.bold ? 'thin' : 'hair', color: { argb: 'FF999999' } } };
        if (l.bold) bd.top = { style: 'thin', color: { argb: 'FF222222' } };
        a.border = bd; v.border = bd;
        row++;
      }
      row++;
    } else if (b.type === 'balance') {
      const fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: b.kind === 'debt' ? 'FFFFF1E6' : 'FFFFF8E1' } };
      ws.mergeCells(row, 1, row, maxCols - 1);
      const a = ws.getCell(row, 1);
      a.value = b.label; a.font = { name: FONT, size: 12, bold: true }; a.fill = fill; a.alignment = { horizontal: 'right', readingOrder: 'rtl' };
      const v = ws.getCell(row, maxCols);
      v.value = Math.round(b.value || 0) / 100; v.numFmt = MONEY; v.font = { name: FONT, size: 12, bold: true }; v.fill = fill;
      row++;
      ws.mergeCells(row, 1, row, maxCols);
      const w = ws.getCell(row, 1);
      w.value = b.words; w.font = { name: FONT, size: 11 }; w.fill = fill; w.alignment = { horizontal: 'right', wrapText: true, readingOrder: 'rtl' };
      ws.getRow(row).height = 30;
      row += 2;
    }
  }

  if (opts.showLogo && rep.signature != null) {
    row++;
    ws.mergeCells(row, 1, row, Math.min(3, maxCols));
    const s = ws.getCell(row, 1);
    s.value = 'توقيع المسئول عن العهدة'; s.font = { name: FONT, size: 11, bold: true }; s.alignment = { horizontal: 'center' };
    row++;
    ws.mergeCells(row, 1, row, Math.min(3, maxCols));
    const n = ws.getCell(row, 1);
    n.value = rep.signature; n.font = { name: FONT, size: 11 }; n.alignment = { horizontal: 'center' };
    row += 2;
    ws.mergeCells(row, 1, row, Math.min(3, maxCols));
    const l = ws.getCell(row, 1);
    l.value = '........................................'; l.alignment = { horizontal: 'center' };
    // ختم الشركة على يسار الصفحة في نفس مستوى التوقيع
    const a = Math.min(3, maxCols) + 1;
    if (a <= maxCols) {
      const from = Math.max(a, maxCols - 2), top = row - 3;
      const put = (rr, v, f) => { if (from < maxCols) ws.mergeCells(rr, from, rr, maxCols); const cc = ws.getCell(rr, from); cc.value = v; cc.font = f; cc.alignment = { horizontal: 'center' }; };
      put(top, 'ختم الشركة', { name: FONT, size: 11, bold: true });
      if (opts.stampB64 || (opts.stamp && fs && fs.existsSync(opts.stamp))) {
        const ext = opts.stampB64 ? 'png' : (path.extname(opts.stamp).slice(1).toLowerCase() || 'png').replace('jpg', 'jpeg');
        const sid = opts.stampB64 ? wb.addImage({ base64: opts.stampB64, extension: 'png' }) : wb.addImage({ filename: opts.stamp, extension: ext === 'jpeg' ? 'jpeg' : ext === 'gif' ? 'gif' : 'png' });
        ws.addImage(sid, { tl: { col: from - 1 + 0.3, row: top }, ext: { width: 120, height: 90 } });
        for (let k = top + 1; k <= row + 2; k++) ws.getRow(k).height = Math.max(ws.getRow(k).height || 15, 22);
      } else put(row, '........................................', { name: FONT, size: 11 });
    }
  }

  if (opts.buffer) return wb.xlsx.writeBuffer();
  await wb.xlsx.writeFile(file);
}

// جدول بعدد أعمدة أقل من الأقصى: آخر عمود (المبلغ) يروح لآخر عمود في الشيت، والعمود قبل الأخير يتمد
function colIndex(i, n, max) {
  if (n === max) return i + 1;
  if (i === n - 1) return max;
  return i + 1;
}
function mergeGap(ws, row, n, max) {
  if (n < max) ws.mergeCells(row, n - 1, row, max - 1);
}

if (isNode) module.exports = { write }; else window.TCExcel = { write };
