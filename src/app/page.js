import Image from "next/image";

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto py-20 px-6 text-center">
      <h1 className="text-5xl font-extrabold mb-6">Welcome to Your Learning Journey</h1>
      <p className="text-xl text-slate-600 mb-10">Access all your computer science units and lessons in one organized place.</p>
      <a href="/units" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg">
        Get Started
      </a>
    </div>
  )
}
