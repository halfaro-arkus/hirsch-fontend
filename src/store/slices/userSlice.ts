import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../../types/user';
import { fetchUsersList, toggleUserFavorite, fetchUserDetails, registerUser } from '../actions/userActions';
import { logoutUser } from '../actions/authActions';

interface UserState {
  users: User[];
  totalItems: number;
  currentPage: number;
  itemsPerPage: number;
  totalPages: number;
  loading: boolean;
  error: string | null;
  searchTerm: string;
  selectedUser: User | null;
  selectedUserLoading: boolean;
  selectedUserError: string | null;
  registrationLoading: boolean;
  registrationError: string | null;
  registrationSuccess: boolean;
}

const initialState: UserState = {
  users: [], // Estado inicial vacío - se llenará desde el backend
  totalItems: 0,
  currentPage: 1,
  itemsPerPage: 25,
  totalPages: 0,
  loading: false,
  error: null,
  searchTerm: '',
  selectedUser: null,
  selectedUserLoading: false,
  selectedUserError: null,
  registrationLoading: false,
  registrationError: null,
  registrationSuccess: false,
};

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      state.currentPage = 1; // Reset to first page when searching
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    setItemsPerPage: (state, action: PayloadAction<number>) => {
      state.itemsPerPage = action.payload;
      state.currentPage = 1; // Reset to first page when changing items per page
    },
    clearError: (state) => {
      state.error = null;
    },
    clearRegistrationState: (state) => {
      state.registrationLoading = false;
      state.registrationError = null;
      state.registrationSuccess = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch users list
      .addCase(fetchUsersList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsersList.fulfilled, (state, action) => {
        console.log('✅ fetchUsersList.fulfilled - Payload:', action.payload);
        console.log('✅ Estado anterior:', { ...state });
        
        state.loading = false;
        state.error = null;
        
        // Verificar la estructura del payload
        if (action.payload && typeof action.payload === 'object') {
          if (Array.isArray(action.payload.users)) {
            state.users = action.payload.users;
            console.log('✅ Users array asignado:', state.users);
          } else if (Array.isArray(action.payload)) {
            // Si el backend devuelve directamente un array
            state.users = action.payload;
            console.log('✅ Users array directo asignado:', state.users);
          } else {
            console.warn('⚠️ Payload no tiene estructura esperada:', action.payload);
            state.users = [];
          }
          
                      // Asignar totalItems
            if (typeof action.payload.totalItems === 'number') {
              state.totalItems = action.payload.totalItems;
            } else if (typeof (action.payload as any).total === 'number') {
              state.totalItems = (action.payload as any).total;
            } else {
              state.totalItems = state.users.length;
            }
          
          // Asignar totalPages
          if (typeof action.payload.totalPages === 'number') {
            state.totalPages = action.payload.totalPages;
          } else {
            state.totalPages = Math.ceil(state.totalItems / state.itemsPerPage);
          }
        } else {
          console.warn('⚠️ Payload inválido:', action.payload);
          state.users = [];
          state.totalItems = 0;
          state.totalPages = 0;
        }
        
        console.log('✅ Estado final:', { ...state });
      })
      .addCase(fetchUsersList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
             // Toggle favorite
       .addCase(toggleUserFavorite.fulfilled, (state, action: PayloadAction<User>) => {
         const updatedUser = action.payload;
         const userIndex = state.users.findIndex(u => u.id === updatedUser.id);
         if (userIndex !== -1) {
           // Actualizar el usuario con los datos reales del backend
           state.users[userIndex] = { ...state.users[userIndex], ...updatedUser };
           console.log('🔄 Usuario actualizado después del toggle:', updatedUser);
         }
       })
       // Fetch user details
       .addCase(fetchUserDetails.pending, (state) => {
         state.selectedUserLoading = true;
         state.selectedUserError = null;
       })
       .addCase(fetchUserDetails.fulfilled, (state, action: PayloadAction<User>) => {
         state.selectedUserLoading = false;
         state.selectedUserError = null;
         state.selectedUser = action.payload;
       })
       .addCase(fetchUserDetails.rejected, (state, action) => {
         state.selectedUserLoading = false;
         state.selectedUserError = action.payload as string;
       })
       // User registration
       .addCase(registerUser.pending, (state) => {
         state.registrationLoading = true;
         state.registrationError = null;
         state.registrationSuccess = false;
       })
       .addCase(registerUser.fulfilled, (state, action) => {
         state.registrationLoading = false;
         state.registrationError = null;
         state.registrationSuccess = true;
         // Si el registro incluye un usuario, lo agregamos a la lista
         if (action.payload.user) {
           state.users.unshift(action.payload.user);
           state.totalItems += 1;
         }
       })
       .addCase(registerUser.rejected, (state, action) => {
         state.registrationLoading = false;
         state.registrationError = action.payload as string;
         state.registrationSuccess = false;
       })
       // Logout - reset state
       .addCase(logoutUser.fulfilled, (state) => {
         state.users = [];
         state.totalItems = 0;
         state.currentPage = 1;
         state.itemsPerPage = 25;
         state.totalPages = 0;
         state.searchTerm = '';
         state.selectedUser = null;
         state.selectedUserLoading = false;
         state.selectedUserError = null;
         state.registrationLoading = false;
         state.registrationError = null;
         state.registrationSuccess = false;
       });
  },
});

export const { setSearchTerm, setCurrentPage, setItemsPerPage, clearError, clearRegistrationState } = userSlice.actions;
export default userSlice.reducer;
