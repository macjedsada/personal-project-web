import room from "../assets/roomDog.jpg";
import roomDog from "../assets/catRoom.jpg";
import { useNavigate } from "react-router";
const Rooms = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center bg-gray-100 ">
      <div className="card card-side bg-base-100 shadow-sm m-8 max-w-3xl w-full ">
        <figure>
          <img src={roomDog} alt="room" className="w-xs" />
        </figure>
        <div className="card-body">
          <div className="card-title">Dog Room Size S</div>
          <div className="w-xs">
            <div>
              Explore the comfort from our Standard Rooms, giving you the most
              simplicity yet...
              <ul>
                <li>Size: 15 sq ft</li>
                <li>Beds: 1 King(s)</li>
                <li>Price: 450 bath</li>
              </ul>
            </div>
          </div>
          <div className="card-actions justify-end">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/booking")}
            >
              Booking
            </button>
          </div>
        </div>
      </div>
      <div className="card card-side bg-base-100 shadow-sm m-8 max-w-3xl w-full">
        <figure>
          <img src={roomDog} alt="room" className="w-xs" />
        </figure>
        <div className="card-body">
          <div className="card-title">Dog Room Size M</div>
          <div className="w-xs">
            <div>
              The Deluxe, suitable for a number of pets to enjoy their vacation.
              Equipped...
              <ul>
                <li>Size: 24 sq ft</li>
                <li>Beds: 1 King(s)</li>
                <li>Price: 500 bath</li>
              </ul>
            </div>
          </div>
          <div className="card-actions justify-end">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/booking")}
            >
              Booking
            </button>
          </div>
        </div>
      </div>
      <div className="card card-side bg-base-100 shadow-sm m-8 max-w-3xl w-full">
        <figure>
          <img src={roomDog} alt="room" className="w-xs" />
        </figure>
        <div className="card-body">
          <div className="card-title">Dog Room Size L</div>
          <div className="w-xs">
            <div>
              The Junior Suite is perfect for larger group of pets giving you
              the extra...
            </div>
            <ul>
              <li>Size: 31 sq ft</li>
              <li>Beds: 1 King(s)</li>
              <li>Price: 600 bath</li>
            </ul>
          </div>
          <div className="card-actions justify-end">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/booking")}
            >
              Booking
            </button>
          </div>
        </div>
      </div>
      <div className="card card-side bg-base-100 shadow-sm m-8 max-w-3xl w-full">
        <figure>
          <img src={room} alt="room" className="w-xs" />
        </figure>
        <div className="card-body">
          <div className="card-title">Cat Room Size S</div>
          <div className="w-xs">
            <div>
              Explore the comfort and height of over 2 meters from our Standard
              Rooms for...
            </div>
            <ul>
              <li>Price: 450 bath</li>
            </ul>
          </div>
          <div className="card-actions justify-end">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/booking")}
            >
              Booking
            </button>
          </div>
        </div>
      </div>
      <div className="card card-side bg-base-100 shadow-sm m-8 max-w-3xl w-full">
        <figure>
          <img src={room} alt="room" className="w-xs" />
        </figure>
        <div className="card-body">
          <div className="card-title">Cat Room Size M</div>
          <div className="w-xs">
            <div>
              Explore the comfort and height of over 2 meters from our Junior
              Suites, giving...
              <ul>
                <li>Price: 500 bath</li>
              </ul>
            </div>
          </div>
          <div className="card-actions justify-end">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/booking")}
            >
              Booking
            </button>
          </div>
        </div>
      </div>
      <div className="card card-side bg-base-100 shadow-sm m-8  max-w-3xl w-full">
        <figure>
          <img src={room} alt="room" className="w-xs" />
        </figure>
        <div className="card-body">
          <div className="card-title">Cat Room Size L</div>
          <div className="w-xs">
            <div>
              Explore the comfort and height of over 3 meters from our Junior
              Suites, giving...
              <ul>
                <li>Price: 600 bath</li>
              </ul>
            </div>
          </div>
          <div className="card-actions justify-end">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/booking")}
            >
              Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Rooms;
