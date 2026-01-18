import api from '@/config/api';
import { 
  Course, 
  CreateCourseRequest, 
  CourseStatusResponse,
  HealthResponse 
} from '@/types';

export const courseService = {
  // Health Check
  async checkHealth(): Promise<HealthResponse> {
    const response = await api.get<HealthResponse>('/health');
    return response.data;
  },

  // Create Course
  async createCourse(data: CreateCourseRequest): Promise<Course> {
    const response = await api.post<Course>('/courses', data);
    return response.data;
  },

  // List All Courses
  async listCourses(): Promise<Course[]> {
    const response = await api.get<Course[]>('/courses');
    return response.data;
  },

  // Get Course by ID
  async getCourseById(id: string): Promise<Course> {
    const response = await api.get<Course>(`/courses/${id}`);
    return response.data;
  },

  // Get Course Status
  async getCourseStatus(id: string): Promise<CourseStatusResponse> {
    const response = await api.get<CourseStatusResponse>(`/courses/${id}/status`);
    return response.data;
  },

  // Generate Scripts
  async generateScripts(id: string, autoApprove: boolean = false): Promise<Course> {
    const response = await api.post<Course>(
      `/courses/${id}/generate-scripts`,
      null,
      { params: { autoApprove } }
    );
    return response.data;
  },

  // Approve All Scripts
  async approveAllScripts(id: string): Promise<Course> {
    const response = await api.post<Course>(`/courses/${id}/approve-all`);
    return response.data;
  },
};
