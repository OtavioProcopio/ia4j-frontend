import { CourseStatus, LessonStatus, Course } from '@/types';

export const VOICE_IDS = [
  { id: '21m00Tcm4TlvDq8ikWAM', name: 'Rachel (Inglês - Feminino)' },
  { id: 'AZnzlk1XvdvUeBnXmlld', name: 'Domi (Inglês - Feminino)' },
  { id: 'EXAVITQu4vr4xnSDxMaL', name: 'Bella (Inglês - Feminino)' },
  { id: 'ErXwobaYiN019PkySvjV', name: 'Antoni (Inglês - Masculino)' },
  { id: 'MF3mGyEYCl7XYWbV9V6O', name: 'Elli (Inglês - Feminino)' },
  { id: 'TxGEqnHWrfWFTfGW9XjX', name: 'Josh (Inglês - Masculino)' },
  { id: 'VR6AewLTigWG4xSOukaG', name: 'Arnold (Inglês - Masculino)' },
  { id: 'pNInz6obpgDQGcFmaJgB', name: 'Adam (Inglês - Masculino)' },
];

export const DEFAULT_TOTAL_LESSONS = 5;
export const MIN_LESSONS = 1;
export const MAX_LESSONS = 20;

export const TONE_OPTIONS = [
  'Amigável e didático',
  'Técnico e prático',
  'Casual e descontraído',
  'Formal e profissional',
  'Motivacional e inspirador',
];

export const POLLING_INTERVAL = 3000; // 3 seconds

export const canGenerateScripts = (course: Course | null): boolean => {
  if (!course) return false;

  // Status must be PLANNING_COMPLETE
  if (course.status !== 'PLANNING_COMPLETE') return false;

  // also check if ANY lesson already has a script
  // If even one lesson has a script, we shouldn't show "Generate Scripts" as the main action
  const hasAnyScript = course.lessons?.some((l) => l.scriptContent);
  return !hasAnyScript;
};

export const canApproveScripts = (status: CourseStatus): boolean => {
  return status === 'SCRIPTS_READY';
};

export const canApproveLesson = (status: LessonStatus): boolean => {
  return status === 'SCRIPT_READY';
};

export const isProcessing = (status: CourseStatus): boolean => {
  return ['GENERATING_SCRIPTS', 'PROCESSING_AUDIO'].includes(status);
};

export const isLessonProcessing = (status: LessonStatus): boolean => {
  return ['GENERATING_SCRIPT', 'QUEUED_FOR_AUDIO', 'PROCESSING_AUDIO'].includes(status);
};
