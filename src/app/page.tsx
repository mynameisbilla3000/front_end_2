import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="mb-8">
          <div className="w-20 h-20 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined text-4xl text-white">location_on</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Civic Setu</h1>
          <p className="text-gray-600">Connect with your community to report and resolve local issues</p>
        </div>
        
        <div className="space-y-4">
          <Link 
            href="/user/feed"
            className="w-full bg-primary-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-600 transition-colors block"
          >
            Get Started
          </Link>
          <Link 
            href="/sign-in"
            className="w-full border border-primary-500 text-primary-500 py-3 px-6 rounded-lg font-semibold hover:bg-primary-50 transition-colors block"
          >
            Sign In
          </Link>
        </div>
        
        <div className="mt-8 text-sm text-gray-500">
          <p>Join thousands of citizens making their communities better</p>
        </div>
      </div>
    </div>
  )
}
