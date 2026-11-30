function Experience() {
  return (
    <aside className="bg-slate-50 p-6 rounded-xl shadow-md border border-slate-200">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 tracking-wide border-b-2 border-blue-500 pb-1 inline-block">
        Навички
      </h2>

      <div className="space-y-6">
        <section>
          <h3 className="text-lg font-semibold text-blue-700 mb-2 uppercase tracking-tighter">
            Hard Skills
          </h3>
          <ol className="list-decimal list-inside space-y-1 text-slate-700">
            <li className="hover:text-blue-600 hover:translate-x-1 transition-all cursor-default">HTML</li>
            <li className="hover:text-blue-600 hover:translate-x-1 transition-all cursor-default">CSS</li>
            <li className="hover:text-blue-600 hover:translate-x-1 transition-all cursor-default">Python</li>
          </ol>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-emerald-700 mb-2 uppercase tracking-tighter">
            Soft Skills
          </h3>
          <ol className="list-decimal list-inside space-y-1 text-slate-700">
            <li className="hover:text-emerald-600 hover:translate-x-1 transition-all cursor-default">Командна робота</li>
            <li className="hover:text-emerald-600 hover:translate-x-1 transition-all cursor-default">Швидке навчання</li>
            <li className="hover:text-emerald-600 hover:translate-x-1 transition-all cursor-default">Відповідальність</li>
          </ol>
        </section>
      </div>
    </aside>
  );
}

export default Experience;