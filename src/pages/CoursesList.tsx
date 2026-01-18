import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCourseStore } from '@/store/courseStore';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Alert } from '@/components/common/Alert';
import { StatusBadge } from '@/components/common/StatusBadge';
import { BookOpen, PlusCircle } from 'lucide-react';
import { formatDate, getCourseDisplayStatus } from '@/utils/helpers';

export const CoursesList = () => {
  const navigate = useNavigate();
  const { courses, isLoading, error, fetchCourses, clearError } = useCourseStore();

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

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
          <h1 className="text-3xl font-bold text-gray-900">Todos os Cursos</h1>
          <p className="text-gray-600 mt-1">
            {courses.length} {courses.length === 1 ? 'curso' : 'cursos'} encontrado
            {courses.length !== 1 && 's'}
          </p>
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

      {/* Courses Grid */}
      {courses.length === 0 ? (
        <div className="card text-center py-12">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 mb-4">Nenhum curso criado ainda</p>
          <button onClick={() => navigate('/create')} className="btn-primary">
            Criar Primeiro Curso
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              onClick={() => navigate(`/courses/${course.id}`)}
              className="card hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="p-2 bg-primary-100 rounded-lg">
                    <BookOpen className="w-5 h-5 text-primary-600" />
                  </div>
                </div>
                <StatusBadge status={getCourseDisplayStatus(course)} />
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                {course.theme}
              </h3>

              <p className="text-sm text-gray-600 mb-3 line-clamp-2">{course.targetAudience}</p>

              <div className="pt-3 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{course.totalLessons} lições</span>
                  <span>{formatDate(course.createdAt).split(' ')[0]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
