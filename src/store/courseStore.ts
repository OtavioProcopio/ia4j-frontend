import { create } from 'zustand';
import { Course, CreateCourseRequest, ApiError } from '@/types';
import { courseService } from '@/services/courseService';
import { lessonService } from '@/services/lessonService';

interface CourseStore {
  courses: Course[];
  currentCourse: Course | null;
  isLoading: boolean;
  error: ApiError | null;

  // Actions
  fetchCourses: () => Promise<void>;
  fetchCourseById: (id: string) => Promise<void>;
  createCourse: (data: CreateCourseRequest) => Promise<Course | null>;
  generateScripts: (id: string, autoApprove?: boolean) => Promise<void>;
  approveAllScripts: (id: string) => Promise<void>;
  approveLesson: (lessonId: string) => Promise<void>;
  clearError: () => void;
  clearCurrentCourse: () => void;
}

export const useCourseStore = create<CourseStore>((set, get) => ({
  courses: [],
  currentCourse: null,
  isLoading: false,
  error: null,
  // ... (omitting middle part as I'll use replace_string_in_file with context)

  fetchCourses: async () => {
    set({ isLoading: true, error: null });
    try {
      const courses = await courseService.listCourses();
      set({ courses, isLoading: false });
    } catch (error) {
      set({ error: error as ApiError, isLoading: false });
    }
  },

  fetchCourseById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const course = await courseService.getCourseById(id);
      set({ currentCourse: course, isLoading: false });
    } catch (error) {
      set({ error: error as ApiError, isLoading: false });
    }
  },

  createCourse: async (data: CreateCourseRequest) => {
    set({ isLoading: true, error: null });
    try {
      const course = await courseService.createCourse(data);
      set((state) => ({
        courses: [course, ...state.courses],
        currentCourse: course,
        isLoading: false,
      }));
      return course;
    } catch (error) {
      set({ error: error as ApiError, isLoading: false });
      return null;
    }
  },

  generateScripts: async (id: string, autoApprove = false) => {
    set({ isLoading: true, error: null });
    try {
      const course = await courseService.generateScripts(id, autoApprove);
      set({ currentCourse: course, isLoading: false });

      // Update in courses list
      set((state) => ({
        courses: state.courses.map((c) => (c.id === id ? course : c)),
      }));
    } catch (error) {
      set({ error: error as ApiError, isLoading: false });
    }
  },

  approveAllScripts: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const course = await courseService.approveAllScripts(id);
      set({ currentCourse: course, isLoading: false });

      // Update in courses list
      set((state) => ({
        courses: state.courses.map((c) => (c.id === id ? course : c)),
      }));
    } catch (error) {
      set({ error: error as ApiError, isLoading: false });
    }
  },

  approveLesson: async (lessonId: string) => {
    set({ isLoading: true, error: null });
    try {
      await lessonService.approveLesson(lessonId);

      // Refresh course data to get updated lesson status
      const currentCourse = get().currentCourse;
      if (currentCourse) {
        const updatedCourse = await courseService.getCourseById(currentCourse.id);
        set({ currentCourse: updatedCourse, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch (error) {
      set({ error: error as ApiError, isLoading: false });
    }
  },

  clearError: () => set({ error: null }),
  clearCurrentCourse: () => set({ currentCourse: null }),
}));
