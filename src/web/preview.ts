const baseStyle = `<style>:where(html,body){margin:0;padding:0;box-sizing:border-box}:where(body){font-family:system-ui,-apple-system,sans-serif;color:#182028;background:#fffef9;padding:16px;line-height:1.5}:where(img){max-width:100%;height:auto}:where(a){color:#5b3cd6}</style>`

export function buildPreviewDoc(source: string): string {
  const trimmed = source.trim()
  if (/<!doctype|<html[\s>]/i.test(trimmed)) {
    if (/<head[\s>]/i.test(trimmed)) return trimmed.replace(/<head([^>]*)>/i, `<head$1>${baseStyle}`)
    if (/<body[\s>]/i.test(trimmed)) return trimmed.replace(/<body([^>]*)>/i, `${baseStyle}<body$1>`)
    return baseStyle + trimmed
  }
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">${baseStyle}</head><body>${source}</body></html>`
}
