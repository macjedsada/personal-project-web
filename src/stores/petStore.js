import { create } from "zustand";
import { persist } from "zustand/middleware";

const PetStore = create(
  persist(
    (set) => ({
      pets: [],

      setPets: (newPets) => set({ pets: newPets }),
      addPet: (pet) => set((state) => ({ pets: [...state.pets, pet] })),
      clearPets: () => set({ pets: [] }),
    }),
    {
      name: "pet-store",
    }
  )
);

export default PetStore;
