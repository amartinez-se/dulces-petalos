import { Link } from 'react-router-dom'

export interface BreadcrumbItem {
  label: string
  to?: string
}

interface HeaderProps {
  breadcrumbs: BreadcrumbItem[]
}

function Header({ breadcrumbs }: HeaderProps) {
  return (
    <header className="border-b border-gray-100 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-3xl font-semibold text-gray-900 tracking-tight">
          <span aria-hidden="true">🌸</span>
          Dulces Pétalos
        </Link>

        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 text-sm text-gray-500">
            {breadcrumbs.map((crumb, index) => (
              <li key={index} className="flex items-center gap-1">
                {index > 0 && (
                  <span aria-hidden="true" className="text-gray-300">
                    /
                  </span>
                )}
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-leaf-700 transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium text-gray-900" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </header>
  )
}

export default Header
