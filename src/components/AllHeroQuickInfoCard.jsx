import { FaBus, FaUser } from "react-icons/fa";
import { PiSteeringWheelFill } from "react-icons/pi";
import IconsInsideCircle from "./IconsInsideCircle";
import { MdDirectionsBus, MdPerson } from "react-icons/md";

const AllHeroQuickInfoCard = () => {
  return (
    <div className="flex justify-between p-2 bg-black/20 rounded-md">
      <div className="busQuickInfoDiv flex flex-col  items-center gap-1   ">
        <IconsInsideCircle icon={<FaBus />} />
        <h4 className="text-xs font-semibold">MH15 QB 5424 </h4>
        <p className="text-xs font-normal">Bus</p>
      </div>
      <div className="verticleDividerLine w-[.8px] h-12 my-auto bg-gray-500 rounded-full"></div>

      <div className="driverQuickInfoDiv flex flex-col items-center gap-1  ">
        <IconsInsideCircle icon={<PiSteeringWheelFill />} />
        <h4 className="text-xs font-semibold">John Sharma</h4>

        <h4 className="text-xs font-normal">Driver</h4>
      </div>
      <div className="verticleDividerLine w-[.8px] h-12 my-auto bg-gray-500 rounded-full"></div>
      <div className="conductorQuickInfoDiv flex flex-col  items-center gap-1 ">
        <IconsInsideCircle icon={<FaUser />} />
        <h4 className="text-xs font-semibold">Vicky Doe </h4>

        <h4 className="text-xs font-normal">Conductor</h4>
      </div>
    </div>
  );
};
export default AllHeroQuickInfoCard;
