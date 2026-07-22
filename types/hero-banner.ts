export interface HeroBanner {
  id: string;
  key: string;
  title: string | null;
  subtitle: string | null;
  description: string | null;
  desktopImage: string;
  mobileImage: string;
  buttonText: string | null;
  buttonUrl: string | null;
  isActive: boolean;
  sortOrder: number;
  startsAt: string | null;
  expiresAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface HeroBannerInput {
  key: string;
  title?: string;
  subtitle?: string;
  description?: string;
  desktopImage: string;
  mobileImage: string;
  buttonText?: string;
  buttonUrl?: string;
  isActive?: boolean;
  sortOrder?: number;
  startsAt?: string;
  expiresAt?: string;
}
