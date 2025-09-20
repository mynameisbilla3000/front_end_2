'use client'

import Link from 'next/link'

export default function MyReportsPage() {
  const reports = [
    {
      id: 1,
      title: "Water Leak in Sector 12",
      description: "Submitted 2 days ago",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ0ycwFBYbIheSs9bfP-tA-Uy1qR10En_rzkMLI6cdY7DKMZtQKme-7x-g9z5-Bs4p4lt9iJDTFNX7oj5EOUJ49hv3q27lUuLKFPjzCB6_upa_YGtyuFu9wSt_sYSGeWlF0CPhTeiM7RGBj_JEQPOkh7umxBcAxdM57cct0NvqEkWRicbTkNKx4VWlrXpv6KYxTs1CP4yNB75Rk4stl3Cx5CzhmtxuzBb0QRDziVH4JJisQU-FSW61gOQxJNvWAfhDpRDFl_Io5ZWb",
      status: "submitted",
      statusText: "Submitted",
      statusColor: "#60a5fa",
      progress: 25,
      steps: "1/4 Steps"
    },
    {
      id: 2,
      title: "Road Pothole on Main Road",
      description: "Submitted 5 days ago",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ0ycwFBYbIheSs9bfP-tA-Uy1qR10En_rzkMLI6cdY7DKMZtQKme-7x-g9z5-Bs4p4lt9iJDTFNX7oj5EOUJ49hv3q27lUuLKFPjzCB6_upa_YGtyuFu9wSt_sYSGeWlF0CPhTeiM7RGBj_JEQPOkh7umxBcAxdM57cct0NvqEkWRicbTkNKx4VWlrXpv6KYxTs1CP4yNB75Rk4stl3Cx5CzhmtxuzBb0QRDziVH4JJisQU-FSW61gOQxJNvWAfhDpRDFl_Io5ZWb",
      status: "in-review",
      statusText: "In Review",
      statusColor: "#fbbf24",
      progress: 50,
      steps: "2/4 Steps"
    },
    {
      id: 3,
      title: "Streetlight Outage in Block C",
      description: "Submitted 2 weeks ago",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJ0ycwFBYbIheSs9bfP-tA-Uy1qR10En_rzkMLI6cdY7DKMZtQKme-7x-g9z5-Bs4p4lt9iJDTFNX7oj5EOUJ49hv3q27lUuLKFPjzCB6_upa_YGtyuFu9wSt_sYSGeWlF0CPhTeiM7RGBj_JEQPOkh7umxBcAxdM57cct0NvqEkWRicbTkNKx4VWlrXpv6KYxTs1CP4yNB75Rk4stl3Cx5CzhmtxuzBb0QRDziVH4JJisQU-FSW61gOQxJNvWAfhDpRDFl_Io5ZWb",
      status: "resolved",
      statusText: "Resolved",
      statusColor: "#34d399",
      progress: 100,
      steps: "4/4 Steps"
    }
  ]

  return (
    <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden" style={{fontFamily: '"Spline Sans", "Noto Sans", sans-serif'}}>
      <div className="flex flex-col gap-4">
        <header className="flex items-center bg-secondary p-4 justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <h1 className="text-text-primary text-2xl font-bold leading-tight tracking-[-0.015em]">My Reports</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="text-text-primary flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-white/50 transition-colors">
              <span className="material-symbols-outlined">settings</span>
            </button>
          </div>
        </header>

        <main className="px-4 flex flex-col gap-4 pb-24">
          {reports.map((report) => (
            <div key={report.id} className="bg-white rounded-xl shadow-sm overflow-hidden p-4">
              <div className="flex items-start gap-4">
                <img 
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-md h-20 w-20 shrink-0" 
                  src={report.image}
                  alt={report.title}
                />
                <div className="flex-grow">
                  <h3 className="text-text-primary text-base font-bold leading-snug">{report.title}</h3>
                  <p className="text-text-secondary text-sm mt-1">{report.description}</p>
                </div>
              </div>
              <div className="mt-3">
                <div className="flex justify-between items-center mb-1" style={{color: report.statusColor}}>
                  <span className="text-xs font-medium">{report.statusText}</span>
                  <span className="text-xs font-medium text-text-secondary">{report.steps}</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-1.5">
                  <div 
                    className="h-1.5 rounded-full" 
                    style={{
                      width: `${report.progress}%`,
                      backgroundColor: report.statusColor
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </main>
      </div>

      <footer className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-sm border-t border-secondary px-4 pb-3 pt-2 z-20">
        <nav className="flex justify-around items-center">
          <Link 
            href="/user/feed" 
            className="flex flex-col items-center justify-center gap-1 text-gray-400 w-20 py-1 rounded-lg hover:bg-secondary transition-colors"
          >
            <span className="material-symbols-outlined">home</span>
            <span className="text-xs font-medium">Home</span>
          </Link>
          <Link 
            href="/user/submit"
            className="flex items-center justify-center text-white bg-orange-500 w-14 h-14 rounded-full shadow-lg transform hover:scale-105 transition-transform -translate-y-4"
          >
            <span className="material-symbols-outlined text-3xl">add</span>
          </Link>
          <Link 
            href="/user/profile" 
            className="flex flex-col items-center justify-center gap-1 text-gray-400 w-20 py-1 rounded-lg hover:bg-secondary transition-colors"
          >
            <span className="material-symbols-outlined">person</span>
            <span className="text-xs font-medium">Profile</span>
          </Link>
        </nav>
      </footer>
    </div>
  )
}
