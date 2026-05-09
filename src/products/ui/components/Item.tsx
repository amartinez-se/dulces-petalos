import { Link } from 'react-router-dom'
import type { Product } from '../../domain/Product'
import Image from '../../../shared/ui/Image'

interface ItemProps {
  product: Product
}

function Item({ product }: ItemProps) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="aspect-square overflow-hidden bg-petal-50">
        <Image
          src={product.imgUrl}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col gap-1 p-4">
        <h2 className="font-semibold text-gray-900">{product.name}</h2>
        <p className="text-sm italic text-gray-500">{product.binomialName}</p>
        <p className="mt-1 font-bold text-leaf-700">
          {product.price.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })}
        </p>
      </div>
    </Link>
  )
}

export default Item
