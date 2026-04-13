import { useEffect, useState } from 'react';
import { api, hadleErrorMessage } from '../../lib/axios';
import {
    PlusIcon,
    ArrowPathIcon,
    DocumentDuplicateIcon,
    LinkIcon,
    ChartBarIcon,
    QueueListIcon,
    TrashIcon
} from '@heroicons/react/24/outline';
import Modal from '../../components/Modal';
import ActivityChart from '../../components/dashboard/ActivityChart';
import Pagination from '../../components/Pagination';
import RegisterNewLinkForm from '../../components/dashboard/RegisterNewLinkForm';
import { toast } from 'react-toastify';

interface LinkData {
    id: string;
    original: string;
    shortened: string;
    clicks: number;
    createdAt: string;
}

export default function Links() {
    const [totalLinks, setTotalLinks] = useState<number>(0);
    const [links, setLinks] = useState<LinkData[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [selectedLink, setSelectedLink] = useState<LinkData | null>(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const [page, setPage] = useState(1);
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    useEffect(() => {
        async function fetchLinks() {
            try {
                setIsLoading(true);
                const response = await api.get('/links', { params: { page, limit: 10 } });
                setLinks(
                    response.data.data.map((link: any) => ({
                        id: link.id,
                        original: link.originalUrl,
                        shortened: `${import.meta.env.VITE_DOMAIN_URL || 'http://localhost:5173'}/${link.shortCode}`,
                        clicks: link.clicks,
                        createdAt: link.createdAt.split('T')[0]
                    }))
                );
                setTotalLinks(response.data.total);
            } catch (error) {
                console.error("Erro ao buscar links:", error);
            } finally {
                setIsLoading(false);
            }
        }

        fetchLinks();
    }, [page, refreshTrigger]);

    const handleCreationSuccess = () => {
        setIsCreateModalOpen(false);
        setRefreshTrigger(prev => prev + 1);
        if (page !== 1) setPage(1);
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm("Tem certeza que deseja remover este link permanentemente?")) return;

        try {
            await api.delete(`/links/${id}`);
            toast.success("Link deletado com sucesso!");
            setRefreshTrigger(prev => prev + 1);
        } catch (error) {
            const errorMessage = hadleErrorMessage(error, "Ocorreu um erro ao deletar este link, tente novamente em alguns instantes")
            toast.error(errorMessage)
        }
    };

    return (
        <div className="min-h-screen bg-zinc-950 p-6 md:p-10 font-sans text-zinc-100 flex flex-col">
            {selectedLink && (
                <Modal
                    isOpen={!!selectedLink}
                    onClose={() => setSelectedLink(null)}
                    title={selectedLink.shortened}
                    width='max-w-xl'
                >
                    <ActivityChart linkId={selectedLink.id} />
                </Modal>
            )}

            {isCreateModalOpen && (
                <Modal
                    isOpen={isCreateModalOpen}
                    onClose={() => setIsCreateModalOpen(false)}
                    title="Encurtar Novo Link"
                    width='max-w-lg'
                >
                    <RegisterNewLinkForm
                        onCancel={() => setIsCreateModalOpen(false)}
                        onSuccess={handleCreationSuccess}
                    />
                </Modal>
            )}

            <div className="max-w-5xl w-full mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 flex-1 flex flex-col">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-extrabold text-white tracking-tight">Meus Links</h1>
                        <p className="text-zinc-400 mt-1">Gerencie suas URLs encurtadas e acompanhe o desempenho.</p>
                    </div>

                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 px-5 rounded-xl transition-all duration-200 shadow-lg shadow-indigo-500/25 active:scale-[0.98] flex items-center gap-2"
                    >
                        <PlusIcon className="w-5 h-5 flex-shrink-0" />
                        Encurtar Novo Link
                    </button>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 rounded-3xl shadow-2xl flex-1 flex flex-col min-h-[400px] relative overflow-hidden">
                    {isLoading ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-500 bg-zinc-900/50 backdrop-blur-sm z-10 animate-in fade-in rounded-3xl">
                            <ArrowPathIcon className="animate-spin w-10 h-10 text-indigo-500 mb-4" />
                            <p className="font-medium text-zinc-300">Carregando seus links...</p>
                        </div>
                    ) : (
                        <div className="flex flex-col h-full">
                            {links.map((link, index) => (
                                <div
                                    key={link.id}
                                    className={`p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 transition-colors hover:bg-zinc-800/40 ${index !== links.length - 1 ? 'border-b border-zinc-800/80' : ''}`}
                                >
                                    <div className="flex-1 min-w-0 pr-4 w-full">
                                        <div className="flex flex-wrap items-center gap-3 mb-2">
                                            <div className="flex items-center gap-2 text-lg font-semibold text-indigo-400 hover:text-indigo-300 transition-colors cursor-pointer group">
                                                <span>{link.shortened}</span>
                                                <DocumentDuplicateIcon className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </div>
                                            <span className="bg-zinc-800 text-zinc-400 text-xs px-2.5 py-1 rounded-full border border-zinc-700/50">
                                                {link.createdAt}
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-2 text-zinc-500 text-sm">
                                            <LinkIcon className="w-4 h-4 shrink-0" />
                                            <p className="truncate" title={link.original}>
                                                {link.original}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between lg:justify-end gap-6 w-full lg:w-auto shrink-0 border-t lg:border-t-0 border-zinc-800/80 pt-5 lg:pt-0 mt-2 lg:mt-0">
                                        <div className="flex flex-col lg:items-end">
                                            <span className="text-xl font-bold text-zinc-200">{link.clicks || 0}</span>
                                            <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">Cliques</span>
                                        </div>

                                        <div className="flex gap-2">
                                            <button onClick={() => setSelectedLink(link)} className="flex items-center gap-2 px-4 py-2.5 bg-zinc-800/80 hover:bg-zinc-700 focus:bg-zinc-700 text-zinc-300 text-sm font-medium rounded-xl transition-all border border-zinc-700/50 hover:cursor-pointer hover:border-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 active:scale-[0.98]">
                                                <ChartBarIcon className="w-4 h-4 text-indigo-400" />
                                                Estatísticas
                                            </button>

                                            <button onClick={() => handleDelete(link.id)} className="flex items-center justify-center w-11 h-11 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl transition-all border border-red-500/20 hover:border-red-500/40 focus:outline-none focus:ring-2 focus:ring-red-500/50 active:scale-[0.98]" title="Excluir link">
                                                <TrashIcon className="w-5 h-5 flex-shrink-0" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {links.length > 0 && (
                                <Pagination
                                    totalItems={totalLinks}
                                    itemsPerPage={10}
                                    currentPage={page}
                                    onPageChange={setPage}
                                />
                            )}

                            {links.length === 0 && (
                                <div className="p-12 text-center text-zinc-500 flex flex-col items-center justify-center flex-1">
                                    <QueueListIcon className="w-12 h-12 mx-auto mb-4 text-zinc-600" />
                                    <p className="text-lg font-medium text-zinc-300">Nenhum link por aqui ainda</p>
                                    <p className="text-sm mt-1">Crie seu primeiro link curto usando o botão acima.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
