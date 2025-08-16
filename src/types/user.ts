export interface User {
  id: number;
  fullName: string;
  locationOrigin: string;
  isFavorite: boolean;
  createdDate: string;
  hirschLabel?: boolean;
  imageUrl?: string;
  species?: string;
  status?: string;
  episodesCount?: number;
}

export interface UserRegistration {
  email: string;
  password: string;
}

export interface UserRegistrationResponse {
  success: boolean;
  message: string;
  user?: User;
}

export interface UsersListResponse {
  users: User[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  itemsPerPage: number;
}

export interface UsersListParams {
  page: number;
  itemsPerPage: number;
  search?: string;
}

export interface UserDetailsResponse {
  user: User;
}
