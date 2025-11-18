import { create } from "zustand";
import type { User } from "../../domain/interfaces/User";
import { createJSONStorage, persist } from "zustand/middleware";
import { loginAction, registerAction } from "../actions/auth.actions";

type AuthState = {
    user: User | null;
    isLoggedIn: boolean;
    authStatus: "checking" | "authenticated" | "not-authenticated";

    //Actions
    login: (email: string, password: string) => Promise<boolean>;
    register: (firstName: string, lastName: string, email: string, password: string) => Promise<boolean>;
    logout: () => Promise<boolean>;
}

export const useAuthStore = create<AuthState>()(persist((set) => ({
  user: null,
  isLoggedIn: false,
  authStatus: 'not-authenticated',

  login: async(email: string, password: string) => {
    try {

        set({ authStatus: 'checking' });

        const user = await loginAction(email, password);

        set({ isLoggedIn: true, user: user, authStatus: 'authenticated' });
        return true;

    } catch (error) {
        console.log(error);
        set({ isLoggedIn: false, user: null, authStatus: 'not-authenticated' });
        return false;
    }
    
  },

  register: async(firstName: string, lastName: string, email: string, password: string) => {
    try {

        set({ authStatus: 'checking' });
        
        const user = await registerAction(firstName, lastName, email, password);

        set({ isLoggedIn: true, user: user, authStatus: 'authenticated' });
        return true;

    } catch (error) {
        console.log(error);
        set({ isLoggedIn: false, user: null, authStatus: 'not-authenticated' });
        return false;
    }
    
  },

  logout: async() => {
    set({ authStatus: 'checking' });
    set({ isLoggedIn: false, user: null, authStatus: 'not-authenticated' });
    return true;
  }

}), {
  name: "my-app-session", // clave en sessionStorage
  storage: createJSONStorage(() => sessionStorage),
}))