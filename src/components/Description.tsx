import type { Product } from '../types/product'

interface DescriptionProps {
  product: Product
}

const fertilizerLabel: Record<Product['fertilizerType'], string> = {
  nitrogen: 'Nitrogenado',
  phosphorus: 'Fosforado',
}

function Description({ product }: DescriptionProps) {
  const rows: { label: string; value: React.ReactNode }[] = [
    { label: 'Nombre', value: product.name },
    { label: 'Nombre científico', value: <em>{product.binomialName}</em> },
    {
      label: 'Precio',
      value: product.price.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' }),
    },
    { label: 'Riegos por semana', value: product.wateringsPerWeek },
    { label: 'Tipo de fertilizante', value: fertilizerLabel[product.fertilizerType] },
    { label: 'Altura', value: `${product.heightInCm} cm` },
  ]

  return (
    <dl className="divide-y divide-gray-100 rounded-2xl border border-gray-100 bg-white shadow-sm">
      {rows.map(({ label, value }) => (
        <div key={label} className="flex gap-4 px-5 py-3">
          <dt className="w-44 shrink-0 text-sm font-medium text-gray-500">{label}</dt>
          <dd className="text-sm text-gray-900">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default Description
