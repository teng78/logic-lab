import katex from 'katex'
const cache = new Map<string, string>()
export const mathFragments = (text: string) => text.split(/(\$[^$\n]+\$)/g)
export function mathHtml(source: string, displayMode = false) {
  const key = String(displayMode) + '|' + source
  if (cache.has(key)) return cache.get(key)!
  const result = katex.renderToString(source, {
    displayMode,
    trust: false,
    throwOnError: true,
    strict: 'error',
    maxSize: 15,
    maxExpand: 1000,
  })
  cache.set(key, result)
  return result
}
