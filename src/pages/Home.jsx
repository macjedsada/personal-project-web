import HeroHome from "../assets/HeroHome.png";
import DogCat from "../assets/dogAndCat.jpg";
const Home = () => {
  return (
    <>
      <div className=" bg-[#8A9F6A] text-white h-150 w-full flex justify-between">
        <div className=" flex-col m-auto ml-12  ">
          <h1 className="text-5xl font-bold">Pets Hotel</h1>
          <p className="py-6">
            Leave your beloved dogs and cats with us - just like leaving them
            with family. This is not just a pet hotel, it is their second home.
            You can be sure your fur baby will be safe, happy, and never feel
            lonely.
          </p>
          <button className="btn btn-primary">Get Started</button>
        </div>
        <div className=" mt-60 mr-12">
          <img src={HeroHome} className="max-w-sm " />
        </div>
      </div>

      <div className="card flex-row   m-12">
        <figure>
          <img src={DogCat} className="w-[1800px]" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">Pet Hotel for Dogs and Cats</h2>
          <p>
            Pet Hotel for Dogs and Cats Air-conditioned Rooms with 24-Hour
            Caretakers Your pets are family, and they deserve only the best. At
            our pet hotel, your furry kids will be treated like royalty. We
            offer safe, clean, and comfortable rooms with dedicated staff
            available around the clock. Your pets will enjoy 4 5 play sessions
            per day, so they'll never feel bored or lonely. Our team has a
            variety of fun activities planned to keep your little ones happy,
            relaxed, and stress-free during their stay away from home.
          </p>
        </div>
      </div>
    </>
  );
};
export default Home;
