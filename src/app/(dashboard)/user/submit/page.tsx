'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function SubmitReportPage() {
  const [description, setDescription] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [isRecording, setIsRecording] = useState(false)

  const categories = [
    {
      id: 'pothole',
      name: 'Pothole',
      icon: 'remove_road',
      bgColor: 'var(--pothole-bg)',
      textColor: 'var(--pothole-text)',
      borderColor: 'var(--pothole-text)'
    },
    {
      id: 'graffiti',
      name: 'Graffiti',
      icon: 'draw',
      bgColor: 'var(--graffiti-bg)',
      textColor: 'var(--graffiti-text)',
      borderColor: 'var(--graffiti-text)'
    },
    {
      id: 'streetlight',
      name: 'Streetlight',
      icon: 'lightbulb',
      bgColor: 'var(--streetlight-bg)',
      textColor: 'var(--streetlight-text)',
      borderColor: 'var(--streetlight-text)'
    },
    {
      id: 'trash',
      name: 'Trash',
      icon: 'delete',
      bgColor: 'var(--trash-text)',
      textColor: 'white',
      borderColor: 'var(--trash-text)'
    },
    {
      id: 'sidewalk',
      name: 'Broken Sidewalk',
      icon: 'construction',
      bgColor: 'var(--sidewalk-bg)',
      textColor: 'var(--sidewalk-text)',
      borderColor: 'var(--sidewalk-text)'
    },
    {
      id: 'other',
      name: 'Other',
      icon: 'help',
      bgColor: 'var(--other-bg)',
      textColor: 'var(--other-text)',
      borderColor: 'var(--other-text)'
    }
  ]

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId)
  }

  const handleRecording = () => {
    setIsRecording(!isRecording)
  }

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col justify-between overflow-x-hidden" style={{fontFamily: '"Public Sans", "Noto Sans", sans-serif'}}>
      <div className="flex-grow">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3">
          <Link href="/user/feed" className="text-gray-800">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </Link>
          <h1 className="flex-1 text-center text-lg font-bold text-gray-900">Report an Issue</h1>
          <div className="w-8"></div>
        </header>

        <main className="p-4 space-y-6 pb-24">
          <section className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold text-gray-800">Describe the issue</h2>
            <p className="text-sm text-gray-500 mb-4">Your detailed description helps us resolve it faster.</p>
            <textarea 
              className="w-full resize-none rounded-xl border-gray-200 bg-gray-50 p-4 text-sm text-gray-700 placeholder-gray-400 focus:border-primary-500 focus:ring-1 focus:ring-primary-500" 
              placeholder="e.g., A large pothole is causing traffic issues on Elm Street."
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </section>

          <section className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold text-gray-800">Record a voice note</h2>
            <p className="text-sm text-gray-500 mb-4">Tap the button to start and stop recording.</p>
            <div className="flex items-center justify-between gap-4 rounded-xl bg-gray-100 p-4">
              <div className="flex items-center gap-3">
                <button 
                  className={`flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg transition-transform active:scale-95 ${
                    isRecording ? 'bg-red-500' : 'bg-primary-500'
                  }`}
                  onClick={handleRecording}
                >
                  <span className="material-symbols-outlined">
                    {isRecording ? 'stop' : 'mic'}
                  </span>
                </button>
                <div>
                  <div className="flex h-8 items-center gap-1">
                    {isRecording && (
                      <>
                        <div className="waveform-bar h-2 w-1 rounded-full bg-primary-300" style={{animationDelay: '-0.1s'}}></div>
                        <div className="waveform-bar h-6 w-1 rounded-full bg-primary-300" style={{animationDelay: '-0.2s'}}></div>
                        <div className="waveform-bar h-4 w-1 rounded-full bg-primary-300" style={{animationDelay: '-0.3s'}}></div>
                        <div className="waveform-bar h-5 w-1 rounded-full bg-primary-300" style={{animationDelay: '-0.4s'}}></div>
                        <div className="waveform-bar h-3 w-1 rounded-full bg-primary-300" style={{animationDelay: '-0.5s'}}></div>
                        <div className="waveform-bar h-6 w-1 rounded-full bg-primary-300" style={{animationDelay: '-0.6s'}}></div>
                        <div className="waveform-bar h-2 w-1 rounded-full bg-primary-300" style={{animationDelay: '-0.7s'}}></div>
                        <div className="waveform-bar h-5 w-1 rounded-full bg-primary-300" style={{animationDelay: '-0.8s'}}></div>
                        <div className="waveform-bar h-4 w-1 rounded-full bg-primary-300" style={{animationDelay: '-0.9s'}}></div>
                        <div className="waveform-bar h-2 w-1 rounded-full bg-primary-300" style={{animationDelay: '-1.0s'}}></div>
                        <div className="waveform-bar h-6 w-1 rounded-full bg-primary-300" style={{animationDelay: '-1.1s'}}></div>
                        <div className="waveform-bar h-3 w-1 rounded-full bg-primary-300" style={{animationDelay: '-1.2s'}}></div>
                      </>
                    )}
                  </div>
                  <p className="text-xs text-gray-500">00:12</p>
                </div>
              </div>
              <button className="text-gray-500 hover:text-red-500">
                <span className="material-symbols-outlined">delete</span>
              </button>
            </div>
          </section>

          <section className="rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="text-base font-semibold text-gray-800">Select Category</h2>
            <p className="text-sm text-gray-500 mb-4">Choose what best describes the issue.</p>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`flex flex-col items-center justify-center gap-2 rounded-xl p-4 transition-all border-2 ${
                    selectedCategory === category.id 
                      ? `border-[${category.borderColor}]` 
                      : 'border-transparent hover:border-[var(--category-border)]'
                  }`}
                  style={{
                    backgroundColor: category.bgColor,
                    color: category.textColor,
                    '--category-border': category.borderColor
                  } as React.CSSProperties}
                  onClick={() => handleCategorySelect(category.id)}
                >
                  <span className="material-symbols-outlined text-3xl">{category.icon}</span>
                  <span className="text-sm font-medium">{category.name}</span>
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-xl bg-green-50 p-3 ring-1 ring-green-200">
              <span className="material-symbols-outlined text-green-700">local_shipping</span>
              <p className="text-xs font-medium text-green-800">Your report will be sent directly to local sanitation for quick cleanup.</p>
            </div>
          </section>

          <button className="w-full rounded-full bg-primary-500 py-4 text-base font-bold text-white shadow-lg shadow-primary-500/30 transition-transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
            Next
          </button>
        </main>
      </div>
    </div>
  )
}
