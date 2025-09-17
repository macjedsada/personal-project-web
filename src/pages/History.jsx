import { useEffect, useState } from "react";
import { authApiGetMeBooking } from "../api/authApi";
import { toast } from "react-toastify";

function History() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await authApiGetMeBooking();
        setBookings(data || []);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch booking history");
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading booking history...
      </div>
    );
  }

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

  return (
    <div className="min-h-screen flex justify-center bg-gray-100 p-4">
      <div className="w-full max-w-4xl">
        <h1 className="text-3xl font-bold text-center mb-6">Booking History</h1>

        {bookings.length > 0 ? (
          bookings.map((booking) => (
            <div
              key={booking.id}
              className="mb-6 bg-white p-6 rounded shadow hover:shadow-lg transition"
            >
              <div className="mb-2">
                <strong>Booked by:</strong> {booking.user?.username || "Guest"}
              </div>
              <div className="mb-2">
                <strong>Check-in:</strong>{" "}
                {booking.checkInDate
                  ? new Date(booking.checkInDate).toLocaleDateString()
                  : "-"}
              </div>
              <div className="mb-2">
                <strong>Check-out:</strong>{" "}
                {booking.checkOutDate
                  ? new Date(booking.checkOutDate).toLocaleDateString()
                  : "-"}
              </div>

              {booking.bookingRooms?.length > 0 ? (
                booking.bookingRooms.map((br) => (
                  <div
                    key={br.id}
                    className="mt-2 p-2 border rounded bg-gray-50 text-gray-700"
                  >
                    <div>
                      <strong>Room:</strong>{" "}
                      {br.rooms?.roomType?.toUpperCase() || "N/A"} - Size:{" "}
                      {br.rooms?.roomSize || "-"} - ฿
                      {br.rooms?.pricePerDay || 0}
                    </div>
                    <div>
                      <strong>Pet:</strong>{" "}
                      {br.Pets?.name?.toUpperCase() || "N/A"} (
                      {br.Pets?.species?.toUpperCase() || "-"})
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-gray-500 mt-2">
                  No rooms booked for this reservation
                </div>
              )}

              <div className="mt-2 font-semibold">
                Total Price for this booking: {totalAllBookings || 0} ฿
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-500">
            You have no booking history yet.
          </div>
        )}
      </div>
    </div>
  );
}

export default History;
