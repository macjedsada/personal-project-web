import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  authApiGetPets,
  authApiUpdatePet,
  authApiDeletePet,
} from "../api/authApi";
import PetBooking from "../components/PetBooking";

function MyPets() {
  const [pets, setPets] = useState([]);
  const [editPetId, setEditPetId] = useState(null);
  const [editPetData, setEditPetData] = useState({
    name: "",
    species: "",
    age: "",
  });
  const [showAddPet, setShowAddPet] = useState(false);

  useEffect(() => {
    fetchPets();
  }, []);

  const fetchPets = async () => {
    try {
      const data = await authApiGetPets();
      setPets(data);
    } catch (err) {
      toast.error("Failed to fetch pets.");
    }
  };

  const handleUpdatePet = async (id) => {
    try {
      await authApiUpdatePet(id, editPetData);
      toast.success("Pet updated successfully.");
      setEditPetId(null);
      fetchPets();
    } catch (err) {
      toast.error("Failed to update pet.");
    }
  };

  const handleDeletePet = async (id) => {
    if (!window.confirm("Are you sure you want to delete this pet?")) return;
    try {
      await authApiDeletePet(id);
      toast.success("Pet deleted successfully.");
      fetchPets();
    } catch (err) {
      toast.error("Failed to delete pet.");
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-6 h-200">
      <h2 className="text-2xl font-bold mb-4">My Pets</h2>

      {/* Add Pet Button */}
      <button
        onClick={() => setShowAddPet(!showAddPet)}
        className="mb-4 bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded cursor-pointer"
      >
        + Add Pet
      </button>

      {showAddPet && (
        <PetBooking
          onAddSuccess={() => {
            fetchPets();
            setShowAddPet(false);
          }}
        />
      )}

      {pets.length === 0 ? (
        <p className="text-gray-500 mt-4">No pets added yet.</p>
      ) : (
        pets.map((pet) => (
          <div key={pet.id} className="border p-4 mb-3 rounded">
            {editPetId === pet.id ? (
              <div className="flex flex-col gap-2">
                <label className=" text-gray-600">Name</label>
                <input
                  type="text"
                  value={editPetData.name}
                  onChange={(e) =>
                    setEditPetData({ ...editPetData, name: e.target.value })
                  }
                  className="input input-bordered w-full"
                  placeholder="Name"
                />
                <label className=" text-gray-600">Age</label>
                <input
                  type="number"
                  value={editPetData.age}
                  onChange={(e) =>
                    setEditPetData({ ...editPetData, age: e.target.value })
                  }
                  className="input input-bordered w-full"
                  placeholder="age"
                />
                <label className=" text-gray-600">Weight</label>
                <input
                  type="text"
                  value={editPetData.weight}
                  onChange={(e) =>
                    setEditPetData({ ...editPetData, weight: e.target.value })
                  }
                  className="input input-bordered w-full"
                  placeholder="weight"
                />
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => handleUpdatePet(pet.id)}
                    className="bg-green-500 hover:bg-green-600 text-white py-1 px-4 rounded cursor-pointer"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditPetId(null)}
                    className="bg-gray-300 hover:bg-gray-400 text-black py-1 px-4 rounded cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex justify-between items-center">
                <div>
                  <div>Name: {pet.name}</div>
                  <div>Age: {pet.age}</div>
                  <div>Weight: {pet.weight}</div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditPetId(pet.id);
                      setEditPetData({
                        name: pet.name,
                        weight: pet.weight,
                        age: pet.age,
                      });
                    }}
                    className="bg-yellow-400 hover:bg-yellow-500 text-white py-1 px-2 rounded cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeletePet(pet.id)}
                    className="bg-red-500 hover:bg-red-600 text-white py-1 px-2 rounded cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default MyPets;
