import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { api } from '../../lib/axios';
import { toast, ToastContainer } from 'react-toastify';

const schema = z.object({
    originalUrl: z.string().min(1, 'A URL é obrigatória.').url('Formato de URL inválido. Ex: https://exemplo.com'),
});

type FormData = z.infer<typeof schema>;

interface RegisterNewLinkFormProps {
    onSuccess: () => void;
    onCancel: () => void;
}

export default function RegisterNewLinkForm({ onSuccess, onCancel }: RegisterNewLinkFormProps) {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data: FormData) => {
        try {
            await api.post('/links', data);
            toast.success('Link encurtado com sucesso!');
            onSuccess();
        } catch (e: any) {
            toast.error(e.response?.data?.error || 'Não foi possível salvar o seu link. Tente novamente.');
        }
    };

    return (
        <>
            <ToastContainer position="top-right" autoClose={3000} />
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 mt-2" noValidate>
                <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-1.5" htmlFor="originalUrl">
                        URL Original
                    </label>
                    <input
                        id="originalUrl"
                        type="url"
                        placeholder="https://sua-pagina.com/caminho/muito-longo"
                        {...register('originalUrl')}
                        className={`w-full px-4 py-3 rounded-xl bg-zinc-800/50 text-white placeholder-zinc-500 border outline-none transition-all ${errors.originalUrl
                                ? 'border-red-500 focus:ring-2 focus:ring-red-500/50 focus:border-red-500'
                                : 'border-zinc-700/50 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 hover:border-zinc-600'
                            }`}
                    />
                    {errors.originalUrl && <p className="mt-1.5 text-xs text-red-400 font-medium">{errors.originalUrl.message}</p>}
                </div>

                <div className="pt-5 mt-2 flex justify-end gap-3 border-t border-zinc-800/80">
                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={isSubmitting}
                        className="px-5 py-2.5 text-sm font-medium text-zinc-300 hover:text-white bg-zinc-800 hover:bg-zinc-700/80 rounded-xl transition-colors focus:outline-none"
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium py-2.5 px-6 rounded-xl transition-all duration-200 shadow-lg shadow-indigo-500/25 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {isSubmitting ? (
                            <>
                                <svg className="animate-spin w-4 h-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Gerando...
                            </>
                        ) : (
                            'Encurtar Link'
                        )}
                    </button>
                </div>
            </form>
        </>
    );
}
