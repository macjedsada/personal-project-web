import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { authApiRegisterPets } from "../api/authApi";
import { toast } from "react-toastify";
import userStore from "../stores/userStore";
import PetStore from "../stores/petStore";

function PetBooking() {
  const { handleSubmit, register } = useForm();
  const navigate = useNavigate();
  const addPet = PetStore((state) => state.addPet);
  const token = userStore((state) => state.token);

  const onSubmit = async (value) => {
    try {
      const resp = await authApiRegisterPets(value, token);
      // console.log(resp);
      toast.success("Register success");

      addPet(resp.data.result);

      navigate("/booking");
    } catch (err) {
      const errMsg = err.response?.data?.error || err.message;
      toast(errMsg);
    }
  };
  return (
    //step
    <div className="min-h-screen flex  justify-center bg-gray-100">
      {/* //form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 m-auto rounded shadow-md w-full max-w-lg mt-8"
      >
        <div className="text-2xl font-bold mb-6 text-center text-gray-700">
          Pet Register
        </div>
        <div className="flex-col flex-wrap gap-4">
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Pet Name</label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 border-gray-300"
              placeholder="PetName"
              {...register("name")}
            />
          </div>
          <div>
            <label className="block text-gray-600 mb-2">Select Species</label>
            <select
              defaultValue="Select..."
              className="select mb-4 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-text border-gray-300"
              {...register("species")}
            >
              <option disabled={true}>Select...</option>
              <option value="DOG">Dog</option>
              <option value="CAT">Cat</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Breed</label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 border-gray-300"
              placeholder="Breed"
              {...register("breed")}
            />
          </div>
          <div>
            <label className="block text-gray-600 mb-2">Gender</label>
            <select
              defaultValue="Select..."
              className="select mb-4 w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-pointer border-gray-300"
              {...register("gender")}
            >
              <option disabled={true}>Select...</option>
              <option value="MALE">Male</option>
              <option value="FEMALE">Female</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Age</label>
            <input
              placeholder="Age"
              min="0"
              mix="100"
              type="number"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-text border-gray-300"
              {...register("age")}
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-600 mb-2">Weight</label>
            <input
              placeholder="Weight"
              type="number"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 cursor-text border-gray-300"
              {...register("weight")}
            />
          </div>
        </div>

        <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded cursor-pointer">
          Submit
        </button>
      </form>
    </div>
  );
}
export default PetBooking;
