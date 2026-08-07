import { FaArrowLeftLong } from "react-icons/fa6";
import IconsInsideCircle from "../components/IconsInsideCircle";
import ImageInsideCircle from "./ImageInsideCircle";
const PageNavBar = ({
  icon = <FaArrowLeftLong size={14} />,
  pageActiveHeading,
  isHome=false
}) => {
  return (
    <div className="pageNavBarDiv sticky top-0 flex items-center gap-2 py-2 bg-white border-b border-gray-600">
      {isHome?<ImageInsideCircle size={30}/>:<IconsInsideCircle icon={icon} />}
      <h2 className="text-base sm:font-medium">{pageActiveHeading}</h2>
    </div>
  );
};
export default PageNavBar;
