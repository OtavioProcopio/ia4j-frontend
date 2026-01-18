// Course Types
export type CourseStatus = 
  | 'DRAFT'
  | 'PLANNING_COMPLETE'
  | 'GENERATING_SCRIPTS'
  | 'SCRIPTS_READY'
  | 'PROCESSING_AUDIO'
  | 'COMPLETED'
  | 'ERROR';

export type LessonStatus =
  | 'WAITING_SCRIPT'
  | 'GENERATING_SCRIPT'
  | 'SCRIPT_READY'
  | 'QUEUED_FOR_AUDIO'
  | 'PROCESSING_AUDIO'
  | 'AUDIO_READY'
  | 'ERROR';

export interface Lesson {
  id: string;
  orderIndex: number;
  title: string;
  topics: string;
  status: LessonStatus;
  scriptContent: string | null;
  audioUrl: string | null;
  audioDurationSeconds: number | null;
  errorMessage: string | null;
}

export interface Course {
  id: string;
  theme: string;
  targetAudience: string;
  objective: string;
  tone: string;
  totalLessons: number;
  voiceId: string | null;
  status: CourseStatus;
  lessons: Lesson[];
  createdAt: string;
}

export interface CreateCourseRequest {
  theme: string;
  targetAudience: string;
  objective: string;
  tone: string;
  totalLessons?: number;
  voiceId?: string;
  autoApprove?: boolean;
}

export interface CourseStatusResponse {
  id: string;
  status: CourseStatus;
  total: number;
  completed: number;
  progress: number;
}

export interface LessonStatusResponse {
  id: string;
  status: LessonStatus;
  hasAudio: boolean;
}

export interface LessonScriptResponse {
  id: string;
  title: string;
  script: string;
  words: number;
}

export interface HealthResponse {
  status: string;
  service: string;
  version: string;
}

export interface ApiError {
  status: number;
  error: string;
  message: string;
  timestamp: string;
}
