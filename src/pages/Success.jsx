import { CircleCheckBig } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router";

function Success() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md text-center">
        <div className=" flex  justify-center mb-8">
          <CircleCheckBig className="text-green-600 w-50 h-50" />
        </div>
        <div className="text-2xl font-bold text-gray-700 mb-2">
          Payment Successful!
        </div>
        <div className="text-gray-600 mb-6">
          Your deposit payment has been successfully received.
        </div>
        <div className="text-gray-500 text-sm">
          Back to Home <span className="loading loading-dots loading-xs"></span>
        </div>
      </div>
    </div>
  );
}

export default Success;
