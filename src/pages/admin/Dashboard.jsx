import { useEffect, useState } from "react";
import {
  authApiAdminGetBookings,
  authApiUpdateBooking,
} from "../../api/adminApi";
import { toast } from "react-toastify";

function Dashboard() {
  const [bookings, setBookings] = useState([]);
  // console.log("bookings", bookings);
  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const data = await authApiAdminGetBookings();
      setBookings(data);
      // console.log("data", data);
    } catch (error) {
      toast.error("Failed to load bookings");
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await authApiUpdateBooking(id, newStatus);
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
      );
      toast.success("Status updated");
    } catch (error) {
      toast.error("Update failed");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Manage Bookings</h1>
      <table className="w-full border-collapse bg-white shadow rounded">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">ID</th>
            <th className="border p-2">User</th>
            <th className="border p-2">Date</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td className="border p-2">{b.id}</td>
              <td className="border p-2">{b.user?.email}</td>
              <td className="border p-2">
                {new Date(b.checkInDate).toLocaleDateString("th-TH")} -
                {new Date(b.checkOutDate).toLocaleDateString("th-TH")}
              </td>
              <td className="border p-2">{b.status}</td>
              <td className="border p-2">
                <select
                  value={b.status}
                  onChange={(e) => handleStatusChange(b.id, e.target.value)}
                  className="border p-1 rounded"
                >
                  <option value="AVAILABLE">AVAILABLE</option>
                  <option value="UNAVAILABLE">UNAVAILABLE</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
