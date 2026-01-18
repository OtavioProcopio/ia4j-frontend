import { CourseStatus, LessonStatus, Course } from '@/types';

// Check if a course is effectively completed based on its lessons
export const isCourseEffectivelyCompleted = (course: Course): boolean => {
  if (!course.lessons || course.lessons.length === 0) return false;

  const lessonsWithAudio = course.lessons.filter((l) => l.audioUrl).length;
  return lessonsWithAudio === course.totalLessons && course.totalLessons > 0;
};

// Get virtual status for display
export const getCourseDisplayStatus = (course: Course): CourseStatus => {
  if (isCourseEffectivelyCompleted(course)) {
    return 'COMPLETED';
  }
  return course.status;
};

export const getStatusColor = (status: CourseStatus | LessonStatus): string => {
  const statusColors: Record<string, string> = {
    // Course Status
    DRAFT: 'bg-gray-100 text-gray-800',
    PLANNING_COMPLETE: 'bg-blue-100 text-blue-800',
    GENERATING_SCRIPTS: 'bg-yellow-100 text-yellow-800',
    SCRIPTS_READY: 'bg-purple-100 text-purple-800',
    PROCESSING_AUDIO: 'bg-orange-100 text-orange-800',
    COMPLETED: 'bg-green-100 text-green-800',
    ERROR: 'bg-red-100 text-red-800',

    // Lesson Status
    WAITING_SCRIPT: 'bg-gray-100 text-gray-800',
    GENERATING_SCRIPT: 'bg-yellow-100 text-yellow-800',
    SCRIPT_READY: 'bg-purple-100 text-purple-800',
    QUEUED_FOR_AUDIO: 'bg-blue-100 text-blue-800',
    AUDIO_READY: 'bg-green-100 text-green-800',
  };

  return statusColors[status] || 'bg-gray-100 text-gray-800';
};

export const getStatusLabel = (status: CourseStatus | LessonStatus): string => {
  const statusLabels: Record<string, string> = {
    // Course Status
    DRAFT: 'Rascunho',
    PLANNING_COMPLETE: 'Planejamento Completo',
    GENERATING_SCRIPTS: 'Gerando Roteiros',
    SCRIPTS_READY: 'Roteiros Prontos',
    PROCESSING_AUDIO: 'Processando Áudio',
    COMPLETED: 'Concluído',
    ERROR: 'Erro',

    // Lesson Status
    WAITING_SCRIPT: 'Aguardando Roteiro',
    GENERATING_SCRIPT: 'Gerando Roteiro',
    SCRIPT_READY: 'Roteiro Pronto',
    QUEUED_FOR_AUDIO: 'Na Fila para Áudio',
    AUDIO_READY: 'Áudio Pronto',
  };

  return statusLabels[status] || status;
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

export const formatDuration = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const estimateDuration = (words: number): string => {
  // 1 word ≈ 0.4 seconds
  const seconds = Math.round(words * 0.4);
  return formatDuration(seconds);
};
