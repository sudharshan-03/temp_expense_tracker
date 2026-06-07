function PlaceholderPage({ title, description }) {
  return (
    <section className="space-y-6">
      <div className="hidden lg:block">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">ExpenseFlow</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">{title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">{description}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
          <p className="text-sm font-semibold text-slate-500">Primary Area</p>
          <div className="mt-5 h-28 rounded-2xl bg-slate-100" />
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
          <p className="text-sm font-semibold text-slate-500">Quick Summary</p>
          <div className="mt-5 h-28 rounded-2xl bg-blue-50" />
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md">
          <p className="text-sm font-semibold text-slate-500">Activity Panel</p>
          <div className="mt-5 h-28 rounded-2xl bg-slate-100" />
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="h-4 w-36 rounded-full bg-slate-200" />
        <div className="mt-6 space-y-3">
          <div className="h-12 rounded-2xl bg-slate-100" />
          <div className="h-12 rounded-2xl bg-slate-100" />
          <div className="h-12 rounded-2xl bg-slate-100" />
        </div>
      </div>
    </section>
  );
}

export default PlaceholderPage;
