/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import React, { useState } from 'react'
import useCartStore from '../store/cartStore'
import { useRouter } from 'next/navigation'
import { createOrder } from '../services/order'

const CheckoutForm: React.FC = () => {
  const { cart, clearCart } = useCartStore()
  const router = useRouter()

  const totalPrice = cart.reduce(
    (total: number, item: any) =>
      total + (Number(item?.product?.price) || 0) * (Number(item?.quantity) || 0),
    0
  )

  const totalItems = cart.reduce(
    (total: number, item: any) => total + (Number(item?.quantity) || 0),
    0
  )

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
  })

  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Build the order payload (no payment fields)
  const buildOrderData = (extra?: Record<string, any>) => ({
    products: cart.map((item: any) => ({
      productRef: item?.product?._id,
      quantity: item?.quantity,
    })),
    ...formData,
    totalPrice,
    totalItems,
    ...extra,
  })

  // Submit order (no payment flow)
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!cart?.length) {
      alert('Your cart is empty.')
      return
    }

    if (!formData.name || !formData.phone || !formData.email || !formData.address) {
      alert('Please fill out all fields.')
      return
    }

    try {
      setSubmitting(true)

      // Create a simple order without payment method
      const orderData = buildOrderData()
      const res = await createOrder(orderData)

      if (res?.error || res?.success === false) throw new Error(res?.error || res?.message)

      alert('Your order has been placed!')
      clearCart()
      router.push('/')
    } catch (err: any) {
      console.error(err)
      alert(err?.message || 'Failed to place order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input
          className="p-4 border-2 border-gray-300 rounded-lg"
          type="text"
          name="name"
          placeholder="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          className="p-4 border-2 border-gray-300 rounded-lg"
          type="text"
          name="phone"
          placeholder="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <input
          className="p-4 border-2 border-gray-300 rounded-lg"
          type="email"
          name="email"
          placeholder="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          className="p-4 border-2 border-gray-300 rounded-lg"
          type="text"
          name="address"
          placeholder="address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <button
          className="p-4 bg-black text-white rounded-lg hover:bg-red-600 duration-300 disabled:opacity-60"
          type="submit"
          disabled={submitting}
        >
          {submitting ? 'Placing order…' : `Order now — $${totalPrice.toFixed(2)}`}
        </button>
      </form>
    </div>
  )
}

export default CheckoutForm
