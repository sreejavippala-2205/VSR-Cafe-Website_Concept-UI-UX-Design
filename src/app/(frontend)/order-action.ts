'use server'

import { getPayload } from 'payload'
import { headers } from 'next/headers'
import config from '@payload-config'
import { maxQuantity, validItem, validName, validPhone, validQuantity } from '@/lib/order-validation'

export async function submitOrder(
  _previous: { message: string; success: boolean },
  form: FormData,
): Promise<{ message: string; success: boolean }> {
  const text = (key: string) => {
    const value = form.get(key)
    return typeof value === 'string' ? value.trim() : ''
  }
  const item = text('item')
  const quantity = Number(text('quantity'))
  const customerName = text('customerName')
  const phone = text('phone')
  if (!validItem(item)) return { message: 'Choose an item from the menu.', success: false }
  if (!validQuantity(quantity)) return { message: `Enter a quantity from 1 to ${maxQuantity}.`, success: false }
  if (!validName(customerName)) return { message: 'Enter your name (2–80 characters).', success: false }
  if (!validPhone(phone)) return { message: 'Enter a valid phone number so the café can contact you.', success: false }

  try {
    const payload = await getPayload({ config })
    const { user } = await payload.auth({ headers: await headers() })
    await payload.create({
      collection: 'orders',
      data: { item, quantity, customerName, phone },
      context: { cafeOrderSubmission: true },
      overrideAccess: false,
      user: user ?? undefined,
    })
    return { message: 'Request received. The café will contact you to confirm availability and pricing. No payment was taken.', success: true }
  } catch {
    return { message: 'We couldn’t send your request. Please try again.', success: false }
  }
}
