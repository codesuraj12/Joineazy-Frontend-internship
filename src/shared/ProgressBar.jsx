export default function ProgressBar({ done, total }) {
    const percent = total ? Math.round((done / total) * 100) : 0

    return (
        <div>
            <p className="mb-1 text-sm text-slate-600">
                {done} of {total} submitted ({percent}%)
            </p>
            <div
                role="progressbar"
                aria-label="Submission progress"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2 overflow-hidden rounded-full bg-slate-200"
            >
                <div className="h-full bg-green-500 transition-all" style={{ width: `${percent}%` }} />
            </div>
        </div>
    )
  }