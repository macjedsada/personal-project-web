import { useEffect, useState } from "react";
import QR from "../assets/QR.JPG";
import { authApiGetMeBooking } from "../api/authApi";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

function Purchase() {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await authApiGetMeBooking();
        setBookings(data);
      } catch (err) {
        toast.error("Failed to fetch booking data.");
      }
    };
    fetchBookings();
  }, []);

  const calculateDays = (checkIn, checkOut) => {
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    const diffTime = Math.abs(outDate - inDate);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const totalAllBookings = bookings.reduce((sum, booking) => {
    const days = calculateDays(booking.checkInDate, booking.checkOutDate);
    const roomPrice = booking.bookingRooms.reduce(
      (roomSum, br) => roomSum + br.rooms.pricePerDay,
      0
    );
    return sum + days * roomPrice;
  }, 0);

  const handleSubmit = () => {
    toast.success("Payment completed successfully 🎉");
    navigate("/success");
  };

  return (
    <div className="flex justify-center bg-gray-100 h-full">
      <div className="flex flex-col justify-center absolute mt-4">
        <ul className="steps">
          <li className="step step-primary">Booking</li>
          <li className="step step-primary">Purchase</li>
          <li className="step">Receive Service</li>
        </ul>
      </div>
      <div className="bg-white p-8 m-auto rounded shadow-md w-full max-w-lg mt-24 mb-12">
        <div className="text-2xl font-bold mb-6 text-center text-gray-700">
          Purchase
        </div>

        {bookings.length > 0 ? (
          bookings.map((booking) => {
            const days = calculateDays(
              booking.checkInDate,
              booking.checkOutDate
            );
            return (
              <div
                key={booking.id}
                className="mb-6 text-gray-600 border-b pb-4"
              >
                <div>
                  <strong>Name:</strong> {booking.user.username}
                </div>
                <div>
                  <strong>Check-in:</strong>{" "}
                  {new Date(booking.checkInDate).toLocaleDateString()}
                </div>
                <div>
                  <strong>Check-out:</strong>{" "}
                  {new Date(booking.checkOutDate).toLocaleDateString()}
                </div>
                <div>
                  <strong>Days:</strong> {days} nights
                </div>

                {booking.bookingRooms?.map((br) => (
                  <div key={br.id}>
                    <div>
                      <strong>Room:</strong> {br.rooms.roomType.toUpperCase()} -
                      Size: {br.rooms.roomSize} - {br.rooms.pricePerDay}{" "}
                      THB/night
                    </div>
                    <div>
                      <strong>Pet:</strong> {br.Pets.name} ({br.Pets.species})
                    </div>
                  </div>
                ))}
              </div>
            );
          })
        ) : (
          <div className="text-center text-gray-500 mb-6">
            No bookings found.
          </div>
        )}

        {bookings.length > 0 && (
          <div className="mt-4 p-4 border-t text-lg font-bold text-gray-700 text-center">
            Total: {totalAllBookings} THB
          </div>
        )}

        <div className="mb-6 text-center">
          <div className="text-lg font-semibold text-red-500">
            Please pay a deposit of 200 THB
          </div>
          <img src={QR} alt="QR Code" className="w-90 h-120 mx-auto mt-4" />
        </div>

        <div className="mt-4">
          <input type="file" className="file-input mb-4" />
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded cursor-pointer "
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}

export default Purchase;
