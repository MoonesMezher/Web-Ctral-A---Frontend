import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCounter = create(persist(
    set => ({
        counter: 0,

        addCounter: () => set(state => ({ counter: state.counter + 1 })),
        minusCounter: () => set(state => ({ counter: state.counter - 1 })),
        reset: () => set({ counter: 0 })
    })
    ,
    {
        name: "counter"
    }
));

export default useCounter;

// > create 
// > set => ({})
// > ({ a: 1, b: 2 })
// > ({ change: () => set({ a: 1 }) })
// > ({ change: () => set(state => ({ a: state.a + 1 })) })
// > persist(set => ({}), { name, ... })
