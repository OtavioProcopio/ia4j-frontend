import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCourseStore } from '@/store/courseStore';
import { BookOpen, Clock, CheckCircle, AlertCircle, PlusCircle } from 'lucide-react';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { StatusBadge } from '@/components/common/StatusBadge';
import { Alert } from '@/components/common/Alert';
import { formatDate, getCourseDisplayStatus } from '@/utils/helpers';

export const Dashboard = () => {
  const navigate = useNavigate();
  const { courses, isLoading, error, fetchCourses, clearError } = useCourseStore();

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const stats = {
    total: courses.length,
    completed: courses.filter((c) => getCourseDisplayStatus(c) === 'COMPLETED').length,
    inProgress: courses.filter((c) =>
      ['GENERATING_SCRIPTS', 'PROCESSING_AUDIO'].includes(getCourseDisplayStatus(c))
    ).length,
    errors: courses.filter((c) => c.status === 'ERROR').length,
  };

  if (isLoading && courses.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" text="Carregando cursos..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Gerencie seus cursos em áudio</p>
        </div>
        <button
          onClick={() => navigate('/create')}
          className="btn-primary flex items-center space-x-2"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Criar Curso</span>
        </button>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert
          type="error"
          title="Erro ao carregar cursos"
          message={error.message}
          onClose={clearError}
        />
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total de Cursos</p>
              <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <BookOpen className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Concluídos</p>
              <p className="text-3xl font-bold text-green-600">{stats.completed}</p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Em Progresso</p>
              <p className="text-3xl font-bold text-yellow-600">{stats.inProgress}</p>
            </div>
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="w-8 h-8 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Com Erros</p>
              <p className="text-3xl font-bold text-red-600">{stats.errors}</p>
            </div>
            <div className="p-3 bg-red-100 rounded-lg">
              <AlertCircle className="w-8 h-8 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Courses List */}
      <div className="card">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Cursos Recentes</h2>

        {courses.length === 0 ? (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">Nenhum curso criado ainda</p>
            <button onClick={() => navigate('/create')} className="btn-primary">
              Criar Primeiro Curso
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {courses.slice(0, 10).map((course) => (
              <div
                key={course.id}
                onClick={() => navigate(`/courses/${course.id}`)}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors"
              >
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{course.theme}</h3>
                  <p className="text-sm text-gray-600 mb-2">{course.targetAudience}</p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>{course.totalLessons} lições</span>
                    <span>•</span>
                    <span>{formatDate(course.createdAt)}</span>
                  </div>
                </div>

                <div className="ml-4">
                  <StatusBadge status={getCourseDisplayStatus(course)} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
