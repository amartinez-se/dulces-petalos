import type { Product } from '../../domain/Product'

const fertilizerLabel: Record<Product['fertilizerType'], string> = {
  nitrogen: 'Nitrogenado',
  phosphorus: 'Fosforado',
}

interface DescriptionProps {
  product: Product
}

function Description({ product }: DescriptionProps) {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
      <dt className="font-medium text-gray-500">Nombre</dt>
      <dd className="text-gray-900">{product.name}</dd>

      <dt className="font-medium text-gray-500">Nombre científico</dt>
      <dd className="text-gray-900">
        <em>{product.binomialName}</em>
      </dd>

      <dt className="font-medium text-gray-500">Precio</dt>
      <dd className="font-semibold text-leaf-700">
        {product.price.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })}
      </dd>

      <dt className="font-medium text-gray-500">Riegos por semana</dt>
      <dd className="text-gray-900">{product.wateringsPerWeek}</dd>

      <dt className="font-medium text-gray-500">Tipo de fertilizante</dt>
      <dd className="text-gray-900">{fertilizerLabel[product.fertilizerType]}</dd>

      <dt className="font-medium text-gray-500">Altura</dt>
      <dd className="text-gray-900">{product.heightInCm} cm</dd>
    </dl>
  )
}

export default Description
