// Memecah teks dari CMS menjadi paragraf (dipisahkan baris kosong).
export const paragraphs = (text) => String(text ?? '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)
