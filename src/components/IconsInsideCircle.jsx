import { FaArrowLeftLong } from "react-icons/fa6";

const IconsInsideCircle = ({
  icon = <FaArrowLeftLong />,
  iconSize = "22px",
  iconCircleBackgroundColor = "transparent",
  borderColor,
  isHover = false,
}) => {
  return (
    <div className="IconsInsideCircle">
      <div
        className={`circleDiv  rounded-full border-2  text-center flex justify-center items-center ${isHover ? "hover:scale-115" : ""}`}
        style={{
          width: iconSize,
          height: iconSize,
          backgroundColor: iconCircleBackgroundColor,
          borderColor: borderColor,
        }}
      >
        {icon}
      </div>
    </div>
  );
};
export default IconsInsideCircle;
