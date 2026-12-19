export default function ProgressBar({ done, total }) {
    const percent = total ? Math.round((done / total) * 100) : 0

    return (
        <div>
            <div className="mb-1.5 flex items-center justify-between text-sm">
                <p className="text-slate-600">
                    {done} of {total} submitted
                </p>
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                    {percent}%
                </span>
            </div>
            <div
                role="progressbar"
                aria-label="Submission progress"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-3 overflow-hidden rounded-full bg-slate-200"
            >
                <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-700"
                    style={{ width: `${percent}%` }}
                />
            </div>
        </div>
    )
  }