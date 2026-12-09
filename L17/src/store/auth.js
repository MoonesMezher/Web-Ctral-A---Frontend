import { create } from "zustand";
import { persist } from "zustand/middleware"

const useAuth = create(
    persist(
        (set) => ({
            accessToken: null,
            refreshToken: null,

            setTokens: (access, refresh) => set({ accessToken: access, refreshToken: refresh })
        }),
        {
            name: "auth"
        }
    )
);

export default useAuth;