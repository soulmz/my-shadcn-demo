/**
 * 页面面包屑导航组件
 * 用于显示当前页面在导航层级中的位置
 */
import { Link } from '@tanstack/react-router'
import type { BreadcrumbItem } from '@/types/header'
import { ChevronRight } from 'lucide-react'

interface PageBreadcrumbProps {
  items: BreadcrumbItem[]
}

/**
 * 面包屑导航组件
 *
 * @example
 * ```tsx
 * <PageBreadcrumb items={[
 *   { label: 'Users', href: '/users' },
 *   { label: 'John Doe' }
 * ]} />
 * ```
 */
export function PageBreadcrumb({ items }: PageBreadcrumbProps) {
  if (!items || items.length === 0) return null

  return (
    <nav
      aria-label='Breadcrumb'
      className='flex items-center space-x-1 text-sm'
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1

        return (
          <div key={index} className='flex items-center'>
            {index > 0 && (
              <ChevronRight className='mx-1 h-4 w-4 text-muted-foreground' />
            )}

            {item.href && !isLast ? (
              <Link
                to={item.href}
                className='text-muted-foreground transition-colors hover:text-foreground'
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={
                  isLast
                    ? 'font-medium text-foreground'
                    : 'text-muted-foreground'
                }
              >
                {item.label}
              </span>
            )}
          </div>
        )
      })}
    </nav>
  )
}
