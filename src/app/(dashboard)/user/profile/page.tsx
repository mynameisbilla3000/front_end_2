'use client'

import { useState } from 'react'

export default function ProfilePage() {
  const [user, setUser] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    district: 'Ranchi',
    state: 'Jharkhand',
    imageUrl: 'https://lh3.googleusercontent.com/a-/AOh14Gh9z_jC_g-QxXj-i_jX_k_X_j_i_j_X_j_i_j_X_j_i_j_X_j_i/s96-c/photo.jpg',
    karma: 1205,
    reportsSubmitted: 12,
    reportsResolved: 8
  })

  return (
    <div className="min-h-screen bg-gray-50" style={{fontFamily: '"Public Sans", "Noto Sans", sans-serif'}}>
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3">
        <h1 className="text-xl font-bold text-gray-900">Profile</h1>
        <button className="text-gray-600">
          <span className="material-symbols-outlined">settings</span>
        </button>
      </header>

      <main className="p-4 space-y-6">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-cover bg-center" style={{backgroundImage: `url('${user.imageUrl}')`}}></div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">{user.firstName} {user.lastName}</h2>
              <p className="text-gray-600">{user.email}</p>
              <p className="text-sm text-gray-500">{user.district}, {user.state}</p>
            </div>
            <button className="text-primary-600">
              <span className="material-symbols-outlined text-2xl">edit</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-primary-600">{user.karma}</div>
            <div className="text-sm text-gray-600">Karma Points</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-green-600">{user.reportsSubmitted}</div>
            <div className="text-sm text-gray-600">Reports Submitted</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-blue-600">{user.reportsResolved}</div>
            <div className="text-sm text-gray-600">Reports Resolved</div>
          </div>
        </div>

        {/* Settings */}
        <div className="bg-white rounded-2xl shadow-sm">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Account Settings</h3>
          </div>
          <div className="divide-y divide-gray-100">
            <button className="w-full p-4 text-left hover:bg-gray-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gray-600">person</span>
                <span className="text-gray-900">Personal Information</span>
              </div>
              <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </button>
            <button className="w-full p-4 text-left hover:bg-gray-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gray-600">notifications</span>
                <span className="text-gray-900">Notifications</span>
              </div>
              <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </button>
            <button className="w-full p-4 text-left hover:bg-gray-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gray-600">privacy_tip</span>
                <span className="text-gray-900">Privacy & Security</span>
              </div>
              <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </button>
            <button className="w-full p-4 text-left hover:bg-gray-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-gray-600">help</span>
                <span className="text-gray-900">Help & Support</span>
              </div>
              <span className="material-symbols-outlined text-gray-400">chevron_right</span>
            </button>
          </div>
        </div>

        {/* Logout */}
        <button className="w-full bg-red-50 text-red-600 py-3 px-4 rounded-xl font-semibold hover:bg-red-100 transition-colors">
          Sign Out
        </button>
      </main>
    </div>
  )
}
