// Application Constants

export const APP_NAME = 'GEDO';
export const APP_FULL_NAME = 'Sistema de Gestión Documental Electrónica';

// Navigation Routes
export const ROUTES = {
  HOME: '/',
  DOCUMENTOS: '/documentos',
  EXPEDIENTES: '/expedientes',
  CONSULTAS: '/consultas',
};

// Document Types
export const DOCUMENT_TYPES = {
  RESOLUCION: 'Resolución',
  INFORME: 'Informe',
  ACTA: 'Acta',
  NOTA: 'Nota',
  DICTAMEN: 'Dictamen',
};

// Document/Expediente Status
export const STATUS = {
  APROBADO: 'Aprobado',
  EN_REVISION: 'En Revisión',
  PENDIENTE: 'Pendiente',
  EN_TRAMITE: 'En Trámite',
  INICIADO: 'Iniciado',
  FINALIZADO: 'Finalizado',
};

// Status Colors for Chips
export const STATUS_COLORS = {
  [STATUS.APROBADO]: 'success',
  [STATUS.EN_REVISION]: 'warning',
  [STATUS.PENDIENTE]: 'default',
  [STATUS.EN_TRAMITE]: 'primary',
  [STATUS.INICIADO]: 'warning',
  [STATUS.FINALIZADO]: 'success',
};

// Pagination
export const ITEMS_PER_PAGE = 10;
export const DEFAULT_PAGE = 1;

// API Configuration
export const API_TIMEOUT = 30000;
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
