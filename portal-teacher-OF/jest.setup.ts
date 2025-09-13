import { TextEncoder, TextDecoder } from 'util'

    // 👇 Polyfill para Jest
    ; (global as any).TextEncoder = TextEncoder
    ; (global as any).TextDecoder = TextDecoder
