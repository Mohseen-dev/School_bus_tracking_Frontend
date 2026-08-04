import { FaArrowLeftLong } from "react-icons/fa6";

const IconsInsideCircle = ({ icon } = <FaArrowLeftLong size={14} />) => {
  return (
    <div className="IconsInsideCircle">
      <div className="circleDiv w-10 h-10 rounded-full border-2 border-gray-600 text-center flex justify-center items-center">
        {icon}
      </div>
    </div>
  );
};
export default IconsInsideCircle;
