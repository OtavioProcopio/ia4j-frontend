import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCourseStore } from '@/store/courseStore';
import { courseService } from '@/services/courseService';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Alert } from '@/components/common/Alert';
import { StatusBadge } from '@/components/common/StatusBadge';
import { ProgressBar } from '@/components/common/ProgressBar';
import {
  ArrowLeft,
  BookOpen,
  Users,
  Target,
  MessageSquare,
  FileText,
  CheckCircle,
  Volume2,
  Clock,
  RefreshCw,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  formatDate,
  formatDuration,
  getCourseDisplayStatus,
  isCourseEffectivelyCompleted,
} from '@/utils/helpers';
import {
  canGenerateScripts,
  canApproveScripts,
  canApproveLesson,
  POLLING_INTERVAL,
} from '@/utils/constants';

export const CourseDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    currentCourse,
    isLoading,
    error,
    fetchCourseById,
    generateScripts,
    approveAllScripts,
    approveLesson,
    clearError,
  } = useCourseStore();

  const [isPolling, setIsPolling] = useState(false);
  const [expandedLessons, setExpandedLessons] = useState<Record<string, boolean>>({});

  const lessonsWithAudio = currentCourse?.lessons.filter((l) => l.audioUrl).length || 0;
  const isFinishedProcessing = currentCourse && isCourseEffectivelyCompleted(currentCourse);

  useEffect(() => {
    if (id) {
      fetchCourseById(id);
    }
  }, [id, fetchCourseById]);

  // Polling for status updates
  useEffect(() => {
    if (!currentCourse || !id) return;

    const shouldPoll =
      ['GENERATING_SCRIPTS', 'PROCESSING_AUDIO'].includes(currentCourse.status) &&
      !isFinishedProcessing;

    if (shouldPoll && !isPolling) {
      setIsPolling(true);

      const interval = setInterval(async () => {
        try {
          const status = await courseService.getCourseStatus(id);

          // Refetch full course if progress changed
          if (status.progress === 100) {
            fetchCourseById(id);
            setIsPolling(false);
          } else {
            fetchCourseById(id);
          }
        } catch (err) {
          console.error('Polling error:', err);
        }
      }, POLLING_INTERVAL);

      return () => {
        clearInterval(interval);
        setIsPolling(false);
      };
    }
  }, [currentCourse, id, fetchCourseById, isPolling, isFinishedProcessing]);

  const handleGenerateScripts = async () => {
    if (id) {
      await generateScripts(id, false);
    }
  };

  const handleApproveAll = async () => {
    if (id) {
      await approveAllScripts(id);
    }
  };

  const handleApproveLesson = async (lessonId: string) => {
    await approveLesson(lessonId);
  };

  const toggleLessonExpansion = (lessonId: string) => {
    setExpandedLessons((prev) => ({
      ...prev,
      [lessonId]: !prev[lessonId],
    }));
  };

  const handleManualRefresh = () => {
    if (id) {
      fetchCourseById(id);
    }
  };

  if (isLoading && !currentCourse) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" text="Carregando curso..." />
      </div>
    );
  }

  if (!currentCourse) {
    return (
      <div className="text-center py-12">
        <Alert
          type="error"
          title="Curso não encontrado"
          message="O curso que você está procurando não existe."
        />
        <button onClick={() => navigate('/')} className="btn-primary mt-4">
          Voltar ao Dashboard
        </button>
      </div>
    );
  }

  const audioProgress =
    currentCourse.totalLessons > 0
      ? Math.round((lessonsWithAudio / currentCourse.totalLessons) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar</span>
        </button>

        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">{currentCourse.theme}</h1>
              <StatusBadge status={getCourseDisplayStatus(currentCourse)} />
            </div>
            <p className="text-gray-600">{formatDate(currentCourse.createdAt)}</p>
          </div>

          <button
            onClick={handleManualRefresh}
            disabled={isLoading}
            className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
            title="Atualizar dados"
          >
            <RefreshCw className={`w-6 h-6 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Error Alert */}
      {error && <Alert type="error" title="Erro" message={error.message} onClose={clearError} />}

      {/* Recommended Next Action */}
      {!isLoading && currentCourse.status === 'SCRIPTS_READY' && (
        <div className="bg-green-50 border border-green-200 p-4 rounded-lg flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <div>
              <p className="font-semibold text-green-900">Roteiros Prontos!</p>
              <p className="text-sm text-green-700">
                Revise os roteiros abaixo e aprove-os para gerar os áudios individuais ou de todos
                de uma vez.
              </p>
            </div>
          </div>
          <button
            onClick={handleApproveAll}
            className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
          >
            Aprovar Tudo e Gerar Áudios
          </button>
        </div>
      )}

      {!isLoading && isCourseEffectivelyCompleted(currentCourse) && (
        <div className="bg-green-50 border border-green-200 p-4 rounded-lg flex items-center space-x-3">
          <CheckCircle className="w-6 h-6 text-green-600" />
          <div>
            <p className="font-semibold text-green-900">Curso Concluído!</p>
            <p className="text-sm text-green-700">
              Todos os áudios foram gerados com sucesso e estão disponíveis abaixo.
            </p>
          </div>
        </div>
      )}

      {/* Course Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-start space-x-3">
            <Users className="w-5 h-5 text-gray-500 mt-0.5" />
            <div>
              <p className="text-xs text-gray-500">Público-Alvo</p>
              <p className="font-medium text-gray-900">{currentCourse.targetAudience}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-start space-x-3">
            <Target className="w-5 h-5 text-gray-500 mt-0.5" />
            <div>
              <p className="text-xs text-gray-500">Objetivo</p>
              <p className="font-medium text-gray-900">{currentCourse.objective}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-start space-x-3">
            <MessageSquare className="w-5 h-5 text-gray-500 mt-0.5" />
            <div>
              <p className="text-xs text-gray-500">Tom</p>
              <p className="font-medium text-gray-900">{currentCourse.tone}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-start space-x-3">
            <BookOpen className="w-5 h-5 text-gray-500 mt-0.5" />
            <div>
              <p className="text-xs text-gray-500">Lições</p>
              <p className="font-medium text-gray-900">{currentCourse.totalLessons}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar for Audio */}
      {currentCourse.status === 'PROCESSING_AUDIO' && !isFinishedProcessing && (
        <div className="card">
          <ProgressBar
            progress={audioProgress}
            total={currentCourse.totalLessons}
            completed={lessonsWithAudio}
            label="Processamento de Áudio"
          />
        </div>
      )}

      {/* Actions */}
      <div className="card">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Ações</h2>

          <div className="flex items-center space-x-3">
            {canGenerateScripts(currentCourse) && (
              <button
                onClick={handleGenerateScripts}
                disabled={isLoading}
                className="btn-primary flex items-center space-x-2"
              >
                <FileText className="w-5 h-5" />
                <span>Gerar Roteiros</span>
              </button>
            )}

            {canApproveScripts(currentCourse.status) && (
              <button
                onClick={handleApproveAll}
                disabled={isLoading}
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md shadow-sm transition-colors flex items-center space-x-2"
              >
                <CheckCircle className="w-5 h-5" />
                <span>Aprovar Todos e Gerar Áudios</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Lessons List */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Lições</h2>

        <div className="space-y-3">
          {currentCourse.lessons.map((lesson) => (
            <div key={lesson.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-1">
                    <span className="flex items-center justify-center w-8 h-8 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                      {lesson.orderIndex}
                    </span>
                    <h3 className="font-semibold text-gray-900">{lesson.title}</h3>
                  </div>
                  <p className="text-sm text-gray-600 ml-11 whitespace-pre-line">{lesson.topics}</p>
                </div>

                <div className="flex flex-col items-end space-y-2">
                  <StatusBadge status={lesson.status} />
                  {canApproveLesson(lesson.status) && (
                    <button
                      onClick={() => handleApproveLesson(lesson.id)}
                      disabled={isLoading}
                      className="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md transition-colors flex items-center space-x-1 whitespace-nowrap"
                    >
                      <CheckCircle className="w-3 h-3" />
                      <span>Aprovar e Gerar Áudio</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Script Preview */}
              {lesson.scriptContent && (
                <div className="ml-11 mt-3 p-3 bg-white rounded border border-gray-200">
                  <div
                    className="flex items-center justify-between mb-2 cursor-pointer hover:bg-gray-50 p-1 -m-1 rounded transition-colors"
                    onClick={() => toggleLessonExpansion(lesson.id)}
                  >
                    <div className="flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-gray-500" />
                      <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                        Roteiro
                      </span>
                    </div>
                    {expandedLessons[lesson.id] ? (
                      <ChevronUp className="w-4 h-4 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                  <p
                    className={`text-sm text-gray-600 whitespace-pre-line ${
                      expandedLessons[lesson.id] ? '' : 'line-clamp-3'
                    }`}
                  >
                    {lesson.scriptContent}
                  </p>
                  {!expandedLessons[lesson.id] && (
                    <button
                      onClick={() => toggleLessonExpansion(lesson.id)}
                      className="text-primary-600 text-xs font-medium mt-1 hover:underline"
                    >
                      Ver roteiro completo
                    </button>
                  )}
                </div>
              )}

              {/* Audio Player */}
              {lesson.audioUrl && (
                <div className="ml-11 mt-3 p-3 bg-white rounded border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Volume2 className="w-4 h-4 text-green-600" />
                      <span className="text-xs font-medium text-gray-700">Áudio Disponível</span>
                    </div>
                    {lesson.audioDurationSeconds && (
                      <div className="flex items-center space-x-1 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{formatDuration(lesson.audioDurationSeconds)}</span>
                      </div>
                    )}
                  </div>
                  <audio controls className="w-full" src={lesson.audioUrl}>
                    Seu navegador não suporta o elemento de áudio.
                  </audio>
                </div>
              )}

              {/* Error Message */}
              {lesson.errorMessage && <Alert type="error" message={lesson.errorMessage} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
