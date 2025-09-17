import axios from "axios";
import userStore from "../stores/userStore";

export const authApiRegister = async (value) => {
  const res = await axios.post(
    "http://localhost:8000/api/auth/register",
    value
  );
  return res;
};

export const authApiLogin = async (value) => {
  const res = await axios.post("http://localhost:8000/api/auth/login", value);
  return res;
};

export const authApiRegisterPets = async (value) => {
  const token = userStore.getState().token;
  const res = await axios.post("http://localhost:8000/api/pet", value, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res;
};

export const authApiGetRooms = async () => {
  const token = userStore.getState().token;
  const res = await axios.get("http://localhost:8000/api/rooms", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data.result;
};

export const authApiGetPets = async () => {
  const token = userStore.getState().token;
  const res = await axios.get("http://localhost:8000/api/pets", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const authApiBooking = async (bookingData) => {
  const token = userStore.getState().token;
  const res = await axios.post(
    "http://localhost:8000/api/booking",
    bookingData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return res.data;
};

export const authApiGetMeBooking = async () => {
  const token = userStore.getState().token;
  const res = await axios.get("http://localhost:8000/api/booking/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

export const authApiUploadSlip = async (bookingId, file) => {
  const token = userStore.getState().token || localStorage.getItem("token");

  const formData = new FormData();
  formData.append("slip", file);

  const res = await axios.post(
    `http://localhost:8000/api/payment/upload-slip/${bookingId}`,
    formData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data;
};
export const authApiUpdatePet = async (petId, petData) => {
  try {
    const token = userStore.getState().token;
    const res = await axios.patch(
      `http://localhost:8000/api/pet/${petId}`,
      petData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return res.data;
  } catch (err) {
    throw err.response?.data || err;
  }
};

export const authApiDeletePet = async (petId) => {
  try {
    const token = userStore.getState().token;
    const res = await axios.delete(`http://localhost:8000/api/pet/${petId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return res.data;
  } catch (err) {
    throw err.response?.data || err;
  }
};
