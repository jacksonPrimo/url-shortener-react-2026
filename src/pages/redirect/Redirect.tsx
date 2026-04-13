import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../../lib/axios';

export default function Redirect() {
    const { code } = useParams();
    const [error, setError] = useState(false);

    useEffect(() => {
        async function fetchOriginalUrl() {
            try {
                const response = await api.get(`/links/${code}/originalUrl`);

                if (response.data && response.data.originalUrl) {
                    window.location.href = response.data.originalUrl;
                } else {
                    setError(true);
                }
            } catch (err) {
                console.error("Erro ao redirecionar:", err);
                setError(true);
            }
        }

        if (code) {
            fetchOriginalUrl();
        }
    }, [code]);

    return (
        <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center p-4 font-sans">
            {!error ? (
                <div className="flex flex-col items-center animate-in fade-in duration-500">
                    <svg className="animate-spin w-12 h-12 text-indigo-500 mb-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <h2 className="text-2xl font-bold text-white mb-2">Redirecionando...</h2>
                    <p className="text-zinc-400">Você está sendo levado ao seu destino.</p>
                </div>
            ) : (
                <div className="flex flex-col items-center max-w-md text-center p-8 bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl animate-in zoom-in-95 duration-200">
                    <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
                        <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-3">Link não encontrado</h2>
                    <p className="text-zinc-400 mb-8 leading-relaxed text-sm">
                        A URL que você tentou acessar não existe, expirou ou foi removida. Verifique o link e tente novamente.
                    </p>
                    <button
                        onClick={() => window.location.href = '/login'}
                        className="w-full bg-zinc-800 hover:bg-zinc-700 text-white font-medium py-3 px-6 rounded-xl transition-colors shrink-0"
                    >
                        Voltar de onde veio
                    </button>
                </div>
            )}
        </div>
    );
}
