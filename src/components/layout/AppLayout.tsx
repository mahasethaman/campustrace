import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopHeader } from './TopHeader'
import { QuickCaptureModal } from '@/components/capture/QuickCaptureModal'

/**
 * AppLayout
 *
 * Main authenticated application shell. Renders the persistent Sidebar,
 * sticky TopHeader, QuickCaptureModal, and the active route's page content via <Outlet />.
 */
export function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [quickCaptureOpen, setQuickCaptureOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-background text-text-primary">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopHeader
          onMenuClick={() => setSidebarOpen(true)}
          onQuickCaptureClick={() => setQuickCaptureOpen(true)}
        />

        <main className="flex-1">
          <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>

      <QuickCaptureModal
        isOpen={quickCaptureOpen}
        onClose={() => setQuickCaptureOpen(false)}
      />
    </div>
  )
}
