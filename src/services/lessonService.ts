import api from '@/config/api';
import { 
  Lesson,
  LessonStatusResponse,
  LessonScriptResponse
} from '@/types';

export const lessonService = {
  // Get Lesson by ID
  async getLessonById(id: string): Promise<Lesson> {
    const response = await api.get<Lesson>(`/lessons/${id}`);
    return response.data;
  },

  // Get Lesson Status
  async getLessonStatus(id: string): Promise<LessonStatusResponse> {
    const response = await api.get<LessonStatusResponse>(`/lessons/${id}/status`);
    return response.data;
  },

  // Get Lesson Script
  async getLessonScript(id: string): Promise<LessonScriptResponse> {
    const response = await api.get<LessonScriptResponse>(`/lessons/${id}/script`);
    return response.data;
  },

  // Approve Lesson
  async approveLesson(id: string): Promise<{ message: string; id: string }> {
    const response = await api.post(`/lessons/${id}/approve`);
    return response.data;
  },

  // Generate Audio (Bypass)
  async generateAudio(id: string): Promise<{ message: string; id: string }> {
    const response = await api.post(`/lessons/${id}/generate-audio`);
    return response.data;
  },
};
