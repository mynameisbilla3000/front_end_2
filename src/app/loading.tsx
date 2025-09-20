export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
          <span className="material-symbols-outlined text-3xl text-white">location_on</span>
        </div>
        <p className="text-gray-600">Loading...</p>
      </div>
    </div>
  )
}
