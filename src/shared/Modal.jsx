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
            className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl p-5 text-slate-900 shadow-xl backdrop:bg-black/50"
        >
            <h2 className="mb-3 text-lg font-semibold">{title}</h2>
            {children}
        </dialog>
    )
}