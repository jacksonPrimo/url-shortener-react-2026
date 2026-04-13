import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
    width?: string;
}

export default function Modal({
    isOpen,
    onClose,
    title,
    children,
    width = "max-w-md"
}: ModalProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
                onClick={onClose}
                aria-hidden="true"
            />
            <div
                className={`relative w-full ${width} bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 fade-in duration-200`}
                role="dialog"
                aria-modal="true"
            >
                <div className={`flex items-center justify-between px-6 py-5 ${title ? 'border-b border-zinc-800/80' : ''}`}>
                    {title && (
                        <h3 className="text-xl font-bold text-white pr-8">{title}</h3>
                    )}

                    <button
                        onClick={onClose}
                        className="absolute right-5 top-5 p-2 text-zinc-400 hover:text-white bg-zinc-800/50 hover:bg-zinc-700/80 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                        aria-label="Fechar modal"
                    >
                        <XMarkIcon className="w-5 h-5 flex-shrink-0" />
                    </button>
                </div>

                <div className="p-6 text-zinc-300">
                    {children}
                </div>
            </div>
        </div>
    );
}
