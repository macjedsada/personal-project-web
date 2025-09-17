import { toast } from "react-toastify";
import {
  authApiBooking,
  authApiGetPets,
  authApiGetRooms,
} from "../api/authApi";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";

function Booking() {
  const { handleSubmit, register } = useForm();
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [pets, setPets] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [roomsRes, petsRes] = await Promise.all([
          authApiGetRooms(),
          authApiGetPets(),
        ]);

        setRooms(roomsRes);
        setPets(petsRes);
      } catch (error) {
        toast.error("Failed to load rooms or pets");
      }
    };

    fetchData();
  }, []);

  const onSubmit = async (value) => {
    try {
      const bookingData = {
        ...value,
        roomId: Number(value.roomId),
        petId: Number(value.petId),
      };
      await authApiBooking(bookingData);
      toast.success("Booking Success");
      navigate("/purchase");
    } catch (err) {
      const errMsg = err.response?.data?.error || err.message;
      toast(errMsg);
    }
  };

  return (
    <div className="min-h-screen flex  justify-center bg-gray-100">
      <div className="flex flex-col justify-center absolute mt-4">
        <ul className="steps">
          <li className="step step-primary">Booking</li>
          <li className="step">Purchase</li>
          <li className="step">Receive Product</li>
        </ul>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 m-auto rounded shadow-md w-full max-w-lg mt-24"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
          Booking
        </h2>
        <div className="flex-col flex-wrap gap-4">
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Check-in Date</label>
            <input
              type="date"
              className="input w-full"
              {...register("checkInDate")}
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Check-out Date</label>
            <input
              type="date"
              className="input w-full"
              {...register("checkOutDate")}
            />
          </div>
        </div>
        <div className="mb-4">
          <label className="block text-gray-600 mb-2">Select Room</label>
          <select
            className="select w-full uppercase"
            defaultValue=""
            {...register("roomId", { required: "Please select a room" })}
          >
            <option disabled value="">
              -- Select Room --
            </option>
            {Array.isArray(rooms) &&
              rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.roomType} - Size: {room.roomSize} - ฿{room.pricePerDay}
                </option>
              ))}
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-gray-600 mb-2">Select Pet</label>
          <select
            className="select w-full"
            defaultValue=""
            {...register("petId", { required: "Please select a pet" })}
          >
            <option disabled value="">
              -- SELECT PET --
            </option>
            {pets.length > 0 ? (
              pets.map((pet) => (
                <option key={pet.id} value={pet.id}>
                  Name: {pet.name} ({pet.species})
                </option>
              ))
            ) : (
              <option disabled>No pets found</option>
            )}
          </select>

          <button
            type="button"
            onClick={() => navigate("/pet")}
            className="mt-3 text-blue-500 hover:underline cursor-pointer"
          >
            + Add Pet
          </button>
        </div>

        <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded cursor-pointer">
          Next Step
        </button>
        <button
          type="reset"
          className="w-full bg-red-300 hover:bg-red-500 text-white font-semibold py-2 px-4 rounded mt-4 cursor-pointer"
        >
          Reset
        </button>
      </form>
    </div>
  );
}
export default Booking;
