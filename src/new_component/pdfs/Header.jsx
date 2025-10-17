import { IoMdAirplane } from "react-icons/io";
import { HiBuildingOffice2 } from "react-icons/hi2";
import { BsHeartPulseFill } from "react-icons/bs";
import { FaCarAlt } from "react-icons/fa";
import { RiIdCardFill } from "react-icons/ri";


const Header = ({ data }) => (
  <div
    className="p-8 py-4 text-white text-center rounded-2xl"
    style={{ background: "linear-gradient(90deg, #4BA1EB 0%, #936FE0 100%)" }}
  >
    <h2 className="text-3xl font-semibold">Hi, {data.travelerName}!</h2>
    <h1 className="text-4xl font-bold mt-2">{data.tripTitle}</h1>
    <p className="text-2xl mt-3">{data.duration}</p>

    <div className="mt-6 flex justify-center items-center gap-6">
      <div className="flex gap-4 text-white">
        <IoMdAirplane />
        <HiBuildingOffice2 />
        <BsHeartPulseFill />
        <FaCarAlt />
        <RiIdCardFill />
      </div>
    </div>
  </div>
);

export default Header;