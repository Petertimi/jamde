import { ReactNode } from 'react'
import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import { AccountSidebar } from './_components/AccountSidebar'

export default async function AccountLayout({ children }: { children: ReactNode }) {
  const session = await auth()
  if (!session?.user) redirect('/api/auth/signin')
  
  return (
    <div className="min-h-screen bg-muted">
      <div className="flex">
        <AccountSidebar />
        <main className="flex-1 lg:ml-64">
          {children}
        </main>
      </div>
    </div>
  )
}
