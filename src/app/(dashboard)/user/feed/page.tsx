'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function FeedPage() {
  const [activeTab, setActiveTab] = useState('community')
  const [activeFilter, setActiveFilter] = useState('my-area')

  const reports = [
    {
      id: 1,
      title: "Pothole on Main Road",
      description: "A large and dangerous pothole has formed on the main road, causing traffic issues and potential damage to vehicles. It's been there for weeks and is getting worse...",
      location: "Ranchi, Jharkhand",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZNoqWzVOm79l349RM9FZLgW15qQpIQnvl0bVMHwtnz9UmJqiuUcMPsReJ_Nkg4MEgLQo2_wZcwL7bpqFlC3HCLp6Tpy3wKeuPAQS5E5ZSoUmK606wifxv6wmhfSJwOHosYqg6oRBWALX0tRHs9KdhT1qVZ5ji1EcNf5ySPQsc86VYe2mJ6bnprS0vZhjGLQRJyL5k51_uM-pd_SQttA0wiAcB_xGR2UrhPUBjB1YELiQC_09C9uSLT4exL_iaLhMUU0VD2fprZScB",
      status: "In Progress",
      statusIcon: "hourglass_top",
      karma: 120,
      karmaColor: "bg-yellow-200",
      upvotes: 1200,
      downvotes: 56,
      comments: 89,
      category: "Roads"
    },
    {
      id: 2,
      title: "Garbage Dump near Market",
      description: "There's a huge pile of garbage near the main market that hasn't been cleaned for days. It's attracting pests and causing a foul smell in the area. Immediate action is needed.",
      location: "Jamshedpur, Jharkhand",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAdW7J6xXvbOigwwUWjd6DeM9IlqrCtTKGZfsNZlNB9wPFijMbRF4_2I4oeMSmbfOU9I5bkYt3crbC1chRXtyv4so59moa1K37MslhmQecHk9bgHHi2l4GUqVbQ7F1X5bx0W1MFv3-kD0xrBUzpWAPz6M4OhttXKUxqB67KTZ6vMe1Vj8sPgUhLhurw4ImY4YJlwEzSLFBgLwgt3FqCJm2ZMNvxKtzFikKu4Ttnq3dtHA26UdokjOqoz4nAdgj-ZfS-yBm9QVIACUru",
      status: "Submitted",
      statusIcon: "pending",
      karma: 85,
      karmaColor: "bg-pink-200",
      upvotes: 982,
      downvotes: 21,
      comments: 45,
      category: "Waste"
    },
    {
      id: 3,
      title: "Wall Defacement",
      description: "Public property near the city park has been defaced with graffiti. This issue was reported and successfully resolved by the authorities within 48 hours. Great job by the team!",
      location: "Dhanbad, Jharkhand",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASQTQr_c17n-FF_pfzOrVmaTTNw9mTBOlPsYDhwWMD7as6Oz5Ep374BVT2dAt8ciNYCbQHYi-SZo_AJLwgQYzdnlfW0ZGb7oZsJHOI6BYDe8yskMR9ziM8b6N_Qh9r6mBz08G04eV8T_afB6Vf9mkF0Q6FD0N9jyhH6w48md4RDiJYkgCEHL2fw4vLMRsd5H924RhvdQqsV2v0BMrn9T6nmNNQfC-fBizlfxwxDWQR5vrWJ-Tfi42z1qKZEVpUBJUYtQOY2MmplAJT",
      status: "Resolved",
      statusIcon: "check_circle",
      karma: 210,
      karmaColor: "bg-teal-200",
      upvotes: 540,
      downvotes: 10,
      comments: 22,
      category: "Other"
    }
  ]

  const filters = [
    { id: 'my-area', label: 'My Area', icon: 'my_location' },
    { id: 'roads', label: 'Roads', icon: null },
    { id: 'waste', label: 'Waste', icon: null },
    { id: 'water', label: 'Water', icon: null },
    { id: 'electricity', label: 'Electricity', icon: null }
  ]

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col justify-between overflow-x-hidden group/design-root" style={{fontFamily: '"Public Sans", "Noto Sans", sans-serif'}}>
      <div className="flex-grow">
        <header className="sticky top-0 z-20 flex flex-col border-b border-gray-200/50 bg-white/90 px-4 pt-4 pb-3 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-3xl text-primary-600">location_on</span>
              <div>
                <div className="flex items-center gap-1">
                  <h1 className="text-xl font-bold tracking-tight text-gray-900">Ranchi</h1>
                  <span className="material-symbols-outlined text-xl text-gray-600">expand_more</span>
                </div>
                <p className="text-xs text-gray-500">Jharkhand, India</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex h-10 w-10 items-center justify-center text-gray-700">
                <span className="material-symbols-outlined text-2xl">settings</span>
              </button>
              <div className="h-10 w-10 rounded-full bg-secondary-200 bg-cover bg-center" style={{backgroundImage: "url('https://lh3.googleusercontent.com/a-/AOh14Gh9z_jC_g-QxXj-i_jX_k_X_j_i_j_X_j_i_j_X_j_i_j_X_j_i/s96-c/photo.jpg')"}}></div>
            </div>
          </div>
          <div className="mt-4 flex w-full rounded-full bg-gray-100 p-1 shadow-inner">
            <button 
              className={`flex-1 rounded-full py-2 text-center text-sm font-semibold shadow-sm transition-colors ${
                activeTab === 'community' 
                  ? 'bg-white text-primary-600' 
                  : 'text-gray-500'
              }`}
              onClick={() => setActiveTab('community')}
            >
              Community Feed
            </button>
            <Link 
              href="/user/my-reports"
              className={`flex-1 rounded-full py-2 text-center text-sm font-medium transition-colors ${
                activeTab === 'my-reports' 
                  ? 'bg-white text-primary-600 font-semibold' 
                  : 'text-gray-500'
              }`}
            >
              My Reports
            </Link>
          </div>
        </header>

        <main className="space-y-4 bg-gray-50 p-4">
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2 no-scrollbar">
            {filters.map((filter) => (
              <button
                key={filter.id}
                className={`flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium shadow-sm transition-colors ${
                  activeFilter === filter.id
                    ? 'bg-primary-100 text-primary-700 font-semibold'
                    : 'bg-white text-gray-700'
                }`}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.icon && <span className="material-symbols-outlined text-lg">{filter.icon}</span>}
                {filter.label}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="card overflow-hidden rounded-2xl bg-white shadow-lg">
                <div className="relative">
                  <img 
                    alt={report.title} 
                    className="h-48 w-full object-cover" 
                    src={report.image}
                  />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-black/50 px-3 py-1 text-sm font-medium text-white backdrop-blur-sm">
                    <span className="material-symbols-outlined text-base">{report.statusIcon}</span>
                    <span>{report.status}</span>
                  </div>
                  <div className="absolute bottom-3 right-3 flex items-center gap-2">
                    <div className={`h-8 w-8 rounded-full ${report.karmaColor}`}></div>
                    <span className="text-sm font-semibold text-white shadow-sm">karma: {report.karma}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h2 className="text-lg font-bold text-gray-800">{report.title}</h2>
                  <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                    {report.description}
                    <a className="font-semibold text-primary-600 hover:underline ml-1" href="#">
                      Read More
                    </a>
                  </p>
                  <p className="mt-1 text-sm text-gray-500">{report.location}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-800 transition-colors hover:bg-green-200">
                        <span className="material-symbols-outlined text-lg">arrow_upward</span>
                        <span>{report.upvotes}</span>
                      </button>
                      <button className="flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-sm font-bold text-red-800 transition-colors hover:bg-red-200">
                        <span className="material-symbols-outlined text-lg">arrow_downward</span>
                        <span>{report.downvotes}</span>
                      </button>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <span className="material-symbols-outlined text-lg">chat_bubble_outline</span>
                      <span>{report.comments} comments</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      <footer className="sticky bottom-0 z-20 w-full bg-white/80 backdrop-blur-sm">
        <div className="relative flex h-16 items-center justify-around border-t border-gray-200/70">
          <Link 
            href="/user/feed" 
            className="flex flex-1 flex-col items-center justify-center gap-1 text-primary-600"
          >
            <span className="material-symbols-outlined text-3xl">home</span>
            <span className="text-xs font-semibold">Home</span>
          </Link>
          <div className="flex-1"></div>
          <Link 
            href="/user/profile" 
            className="flex flex-1 flex-col items-center justify-center gap-1 text-gray-500 transition-colors hover:text-primary-600"
          >
            <span className="material-symbols-outlined text-3xl">person</span>
            <span className="text-xs font-medium">Profile</span>
          </Link>
          <div className="absolute -top-7 left-1/2 -translate-x-1/2">
            <Link 
              href="/user/submit"
              className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg transition-transform hover:scale-105"
            >
              <span className="material-symbols-outlined text-4xl">add</span>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
