import { createFileRoute } from '@tanstack/react-router'
import { DefaultLayout } from '@/components/layouts/default-layout'

export const Route = createFileRoute('/_authenticated')({
  component: DefaultLayout,
})

