"use client"

import { addToWishListAction } from '@/app/lib/actions'
import { useCart } from '@/app/lib/context/cart-context'
import { Product } from '@/app/lib/types'
import { Heart } from 'lucide-react'
import SubmitWishList from './submit-wishlist'

export default function AddToWishList({ product }: { product: Product }) {
 const { wishList } = useCart()

 const addToWishList = addToWishListAction.bind(null, product.id, wishList)
 return (
  <form action={addToWishList} className="flex-1/2 flex">
   <SubmitWishList productId={product.id} />
  </form>


 )
}
