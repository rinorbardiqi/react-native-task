export interface Tracker {
  id: string;
  name: string;
  icon: string;
  units: string;
  habitType: "HABIT_BUILDER" | "HABIT_BREAKER";
  createdAt: string;
  updatedAt: string;
  lastTracked?: string;
}

export interface Entry {
  id: string;
  value: number;
  date: string;
  trackerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTrackerRequest {
  name: string;
  icon: string;
  units: string;
  habitType: "HABIT_BUILDER" | "HABIT_BREAKER";
}

export interface UpdateTrackerRequest {
  name?: string;
  icon?: string;
  units?: string;
  habitType?: "HABIT_BUILDER" | "HABIT_BREAKER";
}

export interface CreateEntryRequest {
  trackerId: string;
  value: number;
  date?: string;
}

export interface UpdateEntryRequest {
  value?: number;
  date?: string;
}

export interface ChartData {
  labels: string[];
  datasets: Array<{
    data: number[];
    color: (opacity?: number) => string;
    strokeWidth: number;
  }>;
}

export interface WeekData {
  week: number;
  data: number[];
}
