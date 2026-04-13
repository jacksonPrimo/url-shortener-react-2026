import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { api, hadleErrorMessage } from '../../lib/axios'
import { Link, useNavigate } from 'react-router-dom'
import { setAccessToken } from '../../services/auth';

const schema = z.object({
    name: z.string().min(1, 'O nome é obrigatório'),
    email: z.string().min(1, 'O email é obrigatório').email('Email inválido'),
    password: z.string().min(9, 'A senha deve ter no mínimo 9 dígitos'),
})

type FormData = z.infer<typeof schema>

export default function SignUp() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
    })
    const navigate = useNavigate();

    const onSubmit = async (data: FormData) => {
        try {
            const response = await api.post('/auth/register', data);
            toast.success("Conta registrada com sucesso!");
            setAccessToken(response.data.accessToken)
            navigate('/links');
        } catch (e) {
            const errorMessage = hadleErrorMessage(e, "Desculpe, ocorreu um erro durante seu cadastro, tente novamente daqui a alguns instantes")
            toast.error(errorMessage)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-zinc-950 p-4 font-sans">
            <ToastContainer position="top-right" autoClose={3000} />

            <div className="w-full max-w-md bg-zinc-900 rounded-3xl shadow-2xl overflow-hidden border border-zinc-800">
                <div className="p-8 sm:p-10">
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-extrabold text-white tracking-tight mb-2">Criar Conta</h2>
                        <p className="text-zinc-400 text-sm">Preencha os dados abaixo para se cadastrar</p>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                        <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-1.5" htmlFor="name">
                                Nome completo
                            </label>
                            <input
                                id="name"
                                type="text"
                                placeholder="Seu nome"
                                {...register('name')}
                                className={`w-full px-4 py-3 rounded-xl bg-zinc-800/50 text-white placeholder-zinc-500 border outline-none transition-all ${errors.name
                                    ? 'border-red-500 focus:ring-2 focus:ring-red-500/50 focus:border-red-500'
                                    : 'border-zinc-700/50 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 hover:border-zinc-600'
                                    }`}
                            />
                            {errors.name && <p className="mt-1.5 text-xs text-red-400 font-medium">{errors.name.message}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-1.5" htmlFor="email">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                placeholder="exemplo@email.com"
                                {...register('email')}
                                className={`w-full px-4 py-3 rounded-xl bg-zinc-800/50 text-white placeholder-zinc-500 border outline-none transition-all ${errors.email
                                    ? 'border-red-500 focus:ring-2 focus:ring-red-500/50 focus:border-red-500'
                                    : 'border-zinc-700/50 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 hover:border-zinc-600'
                                    }`}
                            />
                            {errors.email && <p className="mt-1.5 text-xs text-red-400 font-medium">{errors.email.message}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-zinc-300 mb-1.5" htmlFor="password">
                                Senha
                            </label>
                            <input
                                id="password"
                                type="password"
                                placeholder="Mínimo de 9 dígitos"
                                {...register('password')}
                                className={`w-full px-4 py-3 rounded-xl bg-zinc-800/50 text-white placeholder-zinc-500 border outline-none transition-all ${errors.password
                                    ? 'border-red-500 focus:ring-2 focus:ring-red-500/50 focus:border-red-500'
                                    : 'border-zinc-700/50 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 hover:border-zinc-600'
                                    }`}
                            />
                            {errors.password && <p className="mt-1.5 text-xs text-red-400 font-medium">{errors.password.message}</p>}
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 px-4 rounded-xl transition-all duration-200 shadow-lg shadow-indigo-500/25 active:scale-[0.98]"
                            >
                                {isSubmitting ? 'Enviando...' : 'Criar minha conta'}
                            </button>
                        </div>

                        <p className="text-center text-sm text-zinc-400 mt-6">
                            Já possui uma conta?{' '}
                            <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
                                Fazer login
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    )
}
