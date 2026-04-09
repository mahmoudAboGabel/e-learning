const units = [
  { id: 1, title: 'Unit 1: Fundamentals', desc: 'Introduction to hardware and software.' },
  { id: 2, title: 'Unit 2: Networking', desc: 'Understanding how computers communicate.' },
];

export default function UnitsPage() {
  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold mb-8">Curriculum Overview</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {units.map((unit) => (
          <div key={unit.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <h2 className="text-xl font-bold mb-2">{unit.title}</h2>
            <p className="text-slate-600 mb-4">{unit.desc}</p>
            <a href={`/units/unit${unit.id}`} className="text-blue-600 font-semibold hover:underline">
              View Unit →
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}