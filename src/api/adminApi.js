import axios from "axios";

export const authApiAdminGetBookings = async () => {
  const res = await axios.get("http://localhost:8000/api/admin/");
  // console.log("res", res.data);
  return res.data;
};

export const authApiUpdateBooking = async (id, status) => {
  const res = await axios.patch(
    `http://localhost:8000/api/admin/booking/${id}`,
    { status }
  );
  return res.data;
};
