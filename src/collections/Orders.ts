import type { Access, CollectionConfig } from 'payload'
import { validItem, validName, validPhone, validQuantity } from '../lib/order-validation'

const staffOnly: Access = ({ req }) => req.user?.collection === 'admins'
const staffField = ({ req }: Parameters<Access>[0]) => req.user?.collection === 'admins'

export const Orders: CollectionConfig = {
  slug: 'orders',
  admin: {
    useAsTitle: 'item',
    defaultColumns: ['item', 'quantity', 'customerName', 'status', 'createdAt'],
  },
  access: {
    create: ({ req }) => req.context.cafeOrderSubmission === true || req.user?.collection === 'admins',
    read: staffOnly,
    update: staffOnly,
    delete: staffOnly,
  },
  fields: [
    { name: 'item', type: 'text', required: true, validate: (v) => validItem(v) || 'Select a menu item.' },
    { name: 'quantity', type: 'number', required: true, validate: (v) => validQuantity(v) || 'Enter a valid quantity.' },
    { name: 'customerName', type: 'text', required: true, validate: (v) => validName(v) || 'Enter a valid name.' },
    { name: 'phone', type: 'text', required: true, validate: (v) => validPhone(v) || 'Enter a valid phone number.' },
    {
      name: 'status', type: 'select', required: true, defaultValue: 'pending',
      options: ['pending', 'confirmed', 'completed', 'cancelled'],
      access: { create: staffField, update: staffField },
      admin: { position: 'sidebar' },
    },
  ],
  hooks: {
    beforeValidate: [
      ({ data, operation, req }) => {
        if (data && operation === 'create' && req.context.cafeOrderSubmission === true) {
          return { ...data, status: 'pending' }
        }
        return data
      },
    ],
  },
}
