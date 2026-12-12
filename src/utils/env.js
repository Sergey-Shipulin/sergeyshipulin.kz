// При сборке страница рендерится в Node, где window нет.
export const isBrowser = typeof window !== 'undefined'

const matches = query => isBrowser && window.matchMedia(query).matches

export const reduceMotion = matches('(prefers-reduced-motion: reduce)')
export const finePointer = matches('(pointer: fine)')
