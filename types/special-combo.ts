export interface SpecialCombo {
  id: string;
  title: string;
  key: string;
  description: string | null;
  image: string;
  buttonText: string | null;
  buttonUrl: string | null;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}
