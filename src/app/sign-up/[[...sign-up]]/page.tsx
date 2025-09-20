export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="material-symbols-outlined text-3xl text-white">location_on</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Join Civic Setu</h1>
          <p className="text-gray-600">Create an account to start making a difference in your community</p>
        </div>
        
        <div className="space-y-4">
          <button className="w-full bg-primary-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-600 transition-colors">
            Sign up with Google
          </button>
          <button className="w-full border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
            Sign up with Email
          </button>
        </div>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <a href="/sign-in" className="text-primary-500 hover:underline font-semibold">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
