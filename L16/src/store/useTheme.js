import { create } from "zustand";
import { persist } from "zustand/middleware"

const useTheme = create(persist(
    (set) => ({
        theme: "light",
        
        changeTheme: () => set(state => ({ theme: state.theme === "light"? "dark": "light" }))
    }),
    {
        name: "theme-store"
    }
));

export default useTheme;