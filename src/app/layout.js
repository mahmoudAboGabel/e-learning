import './globals.css'

export const metadata = {
  title: 'Computer Science E-Learning',
  description: 'Master your curriculum with interactive lessons',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <link rel="stylesheet" href="~/src/app/globals.css"></link>
      <body>
        <nav className="bg-white border-b border-slate-200 py-4 px-8 flex justify-between items-center sticky top-0 z-50">
          <h1 className="text-xl font-bold text-blue-600 tracking-tight">EduPlatform</h1>
          <div className="space-x-6 font-medium">
            <a href="/" className="hover:text-blue-600 transition">Home</a>
            <a href="/units" className="hover:text-blue-600 transition">Lessons</a>
            <a href="/about" className="hover:text-blue-600 transition">About</a>
          </div>
        </nav>
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  )
}