// ...existing code...
import React from 'react'
import { Navigation } from '../../components/navigation'
import { AdminDashboard } from '../../components/admin-dashboard'

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Navigation />
      <div className="pt-20">
        <AdminDashboard />
      </div>
    </main>
  )
}
// ...existing code...