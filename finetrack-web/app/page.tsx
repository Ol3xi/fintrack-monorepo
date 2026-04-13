'use client'

import dynamic from 'next/dynamic'

// Carichiamo il componente della dashboard solo sul lato Client
const DashboardContent = dynamic(() => import('./components/DashboardContent'), { 
  ssr: false,
  loading: () => <p className="p-10 text-white">Caricamento...</p> 
})

export default function Page() {
  return (
    <main className="min-h-screen bg-black">
      <DashboardContent />
    </main>
  )
}