import { menu } from './menu'

export const maxQuantity = 20
export const validItem = (value: unknown): value is string =>
  typeof value === 'string' && menu.some((item) => item.name === value)
export const validQuantity = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= maxQuantity
export const validName = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length >= 2 && value.trim().length <= 80
export const validPhone = (value: unknown): value is string =>
  typeof value === 'string' && value.length <= 32 && /^\+?[\d ()-]+$/.test(value) &&
  /^\d{7,15}$/.test(value.replace(/\D/g, ''))
