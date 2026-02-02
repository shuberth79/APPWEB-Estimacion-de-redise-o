
export enum ProjectType {
  REMODEL = 'Remodelación',
  NEW_BUILD = 'Obra Nueva'
}

export enum BudgetLevel {
  BASIC = 'Básico / Funcional',
  STANDARD = 'Estándar / Promedio',
  PREMIUM = 'Premium / Elegante',
  LUXURY = 'Lujo / Vanguardia'
}

export interface LeadData {
  name: string;
  email: string;
  m2: number;
  projectType: ProjectType;
  sector: string;
  budgetLevel: BudgetLevel;
  spaces: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export const GUAYAQUIL_SECTORS = [
  "Samborondón",
  "Vía a la Costa",
  "Puerto Santa Ana",
  "Urdesa",
  "Los Ceibos",
  "Vía Daule",
  "Norte (Kennedy/Alborada)",
  "Sur (Centenario)",
  "Salitre (Daule)"
];
