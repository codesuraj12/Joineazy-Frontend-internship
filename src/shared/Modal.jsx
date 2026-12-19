import { useEffect, useRef } from 'react'

// The native <dialog> traps keyboard focus for us.
export default function Modal({ title, onClose, children }) {
    const ref = useRef(null)

    useEffect(() => {
        const dialog = ref.current
        dialog.showModal()
        return () => dialog.close()
    }, [])

    return (
        <dialog
            ref={ref}
            aria-label={title}
            onCancel={(e) => {
                e.preventDefault() // Escape key: let React remove the dialog
                onClose()
            }}
            className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl backdrop:bg-slate-900/60 backdrop:backdrop-blur-sm"
        >
            <h2 className="mb-4 border-b border-slate-100 pb-3 text-xl font-semibold">{title}</h2>
            {children}
        </dialog>
    )
}