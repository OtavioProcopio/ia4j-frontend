interface StatusBadgeProps {
  status: string;
  className?: string;
}

export const StatusBadge = ({ status, className = '' }: StatusBadgeProps) => {
  const getStatusColor = (status: string): string => {
    const statusColors: Record<string, string> = {
      DRAFT: 'bg-gray-100 text-gray-800',
      PLANNING_COMPLETE: 'bg-blue-100 text-blue-800',
      GENERATING_SCRIPTS: 'bg-yellow-100 text-yellow-800',
      SCRIPTS_READY: 'bg-purple-100 text-purple-800',
      PROCESSING_AUDIO: 'bg-orange-100 text-orange-800',
      COMPLETED: 'bg-green-100 text-green-800',
      ERROR: 'bg-red-100 text-red-800',
      WAITING_SCRIPT: 'bg-gray-100 text-gray-800',
      GENERATING_SCRIPT: 'bg-yellow-100 text-yellow-800',
      SCRIPT_READY: 'bg-purple-100 text-purple-800',
      QUEUED_FOR_AUDIO: 'bg-blue-100 text-blue-800',
      AUDIO_READY: 'bg-green-100 text-green-800',
    };
    return statusColors[status] || 'bg-gray-100 text-gray-800';
  };

  const getStatusLabel = (status: string): string => {
    const statusLabels: Record<string, string> = {
      DRAFT: 'Rascunho',
      PLANNING_COMPLETE: 'Planejamento Completo',
      GENERATING_SCRIPTS: 'Gerando Roteiros',
      SCRIPTS_READY: 'Roteiros Prontos',
      PROCESSING_AUDIO: 'Processando Áudio',
      COMPLETED: 'Concluído',
      ERROR: 'Erro',
      WAITING_SCRIPT: 'Aguardando Roteiro',
      GENERATING_SCRIPT: 'Gerando Roteiro',
      SCRIPT_READY: 'Roteiro Pronto',
      QUEUED_FOR_AUDIO: 'Na Fila',
      AUDIO_READY: 'Áudio Pronto',
    };
    return statusLabels[status] || status;
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
        status
      )} ${className}`}
    >
      {getStatusLabel(status)}
    </span>
  );
};
