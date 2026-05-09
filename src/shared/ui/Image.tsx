const FALLBACK =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f0fdf4'/%3E%3Ctext x='50' y='55' font-size='40' text-anchor='middle' dominant-baseline='middle'%3E🌿%3C/text%3E%3C/svg%3E"

interface ImageProps {
  src: string
  alt: string
  className?: string
}

function Image({ src, alt, className }: ImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(e) => {
        e.currentTarget.src = FALLBACK
      }}
    />
  )
}

export default Image
