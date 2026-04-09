export default function UnitOne() {
  const lessons = [
    { id: 1, name: 'Lesson 1: Introduction' },
    { id: 2, name: 'Lesson 2: Advanced Concepts' },
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <nav className="text-sm text-slate-500 mb-4 italic"><a href="/units">Units</a> / Unit 2</nav>
      <h1 className="text-3xl font-bold mb-6">Unit 2: Fundamentals</h1>
      <div className="space-y-4">
        {lessons.map((lesson) => (
          <a 
            key={lesson.id}
            href={`/units/unit1/lesson${lesson.id}`} 
            className="block p-4 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition"
          >
            {lesson.name}
          </a>
        ))}
      </div>
    </div>
  )
}