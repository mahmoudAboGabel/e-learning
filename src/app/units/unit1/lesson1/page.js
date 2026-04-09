export default function LessonPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
        <h1 className="text-4xl font-bold mb-4 text-slate-800">Lesson 1: Introduction</h1>
        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-600 mb-6">
            In this lesson, we will explore the foundational elements of the topic. 
            Ensure you take notes as we progress through the interactive components.
          </p>
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-6">
            <p className="text-blue-700 font-medium italic">Key Takeaway: Persistence is the key to mastering code.</p>
          </div>
        </div>
        <div className="mt-12 flex justify-between border-t pt-6">
          <a href="/units/unit1" className="text-slate-500 hover:text-black">← Back to Unit</a>
          <a href="/units/unit1/lesson2" className="bg-slate-800 text-white px-4 py-2 rounded">Next Lesson</a>
        </div>
      </div>
    </div>
  )
}