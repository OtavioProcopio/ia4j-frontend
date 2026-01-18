import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCourseStore } from '@/store/courseStore';
import { CreateCourseRequest } from '@/types';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { Alert } from '@/components/common/Alert';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { 
  TONE_OPTIONS, 
  VOICE_IDS, 
  DEFAULT_TOTAL_LESSONS,
  MIN_LESSONS,
  MAX_LESSONS 
} from '@/utils/constants';

export const CreateCourse = () => {
  const navigate = useNavigate();
  const { createCourse, isLoading, error, clearError } = useCourseStore();

  const [formData, setFormData] = useState<CreateCourseRequest>({
    theme: '',
    targetAudience: '',
    objective: '',
    tone: TONE_OPTIONS[0],
    totalLessons: DEFAULT_TOTAL_LESSONS,
    voiceId: VOICE_IDS[0].id,
    autoApprove: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const course = await createCourse(formData);
    if (course) {
      navigate(`/courses/${course.id}`);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) : value,
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.checked,
    }));
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar</span>
        </button>
        
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-primary-100 rounded-lg">
            <Sparkles className="w-8 h-8 text-primary-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Criar Novo Curso</h1>
            <p className="text-gray-600 mt-1">
              A IA irá gerar o planejamento e os roteiros das aulas
            </p>
          </div>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert
          type="error"
          title="Erro ao criar curso"
          message={error.message}
          onClose={clearError}
        />
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="card space-y-6">
        {/* Theme */}
        <div>
          <label htmlFor="theme" className="label">
            Tema do Curso *
          </label>
          <input
            type="text"
            id="theme"
            name="theme"
            value={formData.theme}
            onChange={handleChange}
            placeholder="Ex: Python para Data Science"
            className="input-field"
            required
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500 mt-1">
            Descreva o tema principal do curso
          </p>
        </div>

        {/* Target Audience */}
        <div>
          <label htmlFor="targetAudience" className="label">
            Público-Alvo *
          </label>
          <input
            type="text"
            id="targetAudience"
            name="targetAudience"
            value={formData.targetAudience}
            onChange={handleChange}
            placeholder="Ex: Cientistas de dados iniciantes"
            className="input-field"
            required
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500 mt-1">
            Quem é o público-alvo deste curso?
          </p>
        </div>

        {/* Objective */}
        <div>
          <label htmlFor="objective" className="label">
            Objetivo do Curso *
          </label>
          <textarea
            id="objective"
            name="objective"
            value={formData.objective}
            onChange={handleChange}
            placeholder="Ex: Dominar pandas, numpy e matplotlib"
            className="input-field min-h-24 resize-none"
            required
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500 mt-1">
            O que os alunos vão aprender?
          </p>
        </div>

        {/* Tone */}
        <div>
          <label htmlFor="tone" className="label">
            Tom do Curso *
          </label>
          <select
            id="tone"
            name="tone"
            value={formData.tone}
            onChange={handleChange}
            className="input-field"
            required
            disabled={isLoading}
          >
            {TONE_OPTIONS.map((tone) => (
              <option key={tone} value={tone}>
                {tone}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">
            Escolha o estilo de comunicação
          </p>
        </div>

        {/* Total Lessons */}
        <div>
          <label htmlFor="totalLessons" className="label">
            Número de Lições
          </label>
          <input
            type="number"
            id="totalLessons"
            name="totalLessons"
            value={formData.totalLessons}
            onChange={handleChange}
            min={MIN_LESSONS}
            max={MAX_LESSONS}
            className="input-field"
            disabled={isLoading}
          />
          <p className="text-xs text-gray-500 mt-1">
            Entre {MIN_LESSONS} e {MAX_LESSONS} lições (padrão: {DEFAULT_TOTAL_LESSONS})
          </p>
        </div>

        {/* Voice ID */}
        <div>
          <label htmlFor="voiceId" className="label">
            Voz (Opcional)
          </label>
          <select
            id="voiceId"
            name="voiceId"
            value={formData.voiceId}
            onChange={handleChange}
            className="input-field"
            disabled={isLoading}
          >
            {VOICE_IDS.map((voice) => (
              <option key={voice.id} value={voice.id}>
                {voice.name}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">
            Escolha a voz para os áudios (ElevenLabs)
          </p>
        </div>

        {/* Auto Approve */}
        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            id="autoApprove"
            name="autoApprove"
            checked={formData.autoApprove}
            onChange={handleCheckboxChange}
            className="mt-1 w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            disabled={isLoading}
          />
          <div>
            <label htmlFor="autoApprove" className="text-sm font-medium text-gray-700 cursor-pointer">
              Aprovar roteiros automaticamente
            </label>
            <p className="text-xs text-gray-500 mt-1">
              Se marcado, os roteiros serão aprovados automaticamente após a geração
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-4 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn-secondary"
            disabled={isLoading}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn-primary flex items-center space-x-2"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <LoadingSpinner size="sm" />
                <span>Criando...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Criar Curso</span>
              </>
            )}
          </button>
        </div>
      </form>

      {/* Info Card */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h3 className="font-semibold text-blue-900 mb-2">ℹ️ Como funciona?</h3>
        <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
          <li>A IA irá analisar suas informações e criar um plano de aulas</li>
          <li>O planejamento leva cerca de 5-15 segundos</li>
          <li>Depois você poderá gerar os roteiros das lições</li>
          <li>Por fim, aprovar e gerar os áudios</li>
        </ul>
      </div>
    </div>
  );
};
