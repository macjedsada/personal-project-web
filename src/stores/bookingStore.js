import create from "zustand";

const useBookingStore = create((set) => ({
  bookingForm: {},
  setBookingForm: (data) => set({ bookingForm: data }),
}));

export default useBookingStore;
