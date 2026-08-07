import { FaCheck } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";
import IconsInsideCircle from "../../components/IconsInsideCircle";
const ScannedStatusConfirm = () => {
  return (
    <div className=" scannedStatusConfirmDiv absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-green-600 px-5 py-15 rounded-md flex justify-center items-center ">
      {/* //! Add onClick Event */}
      <div className="absolute right-3 top-3 ">
        <IconsInsideCircle
          icon={<RxCross2 color="white" />}
          iconCircleBackgroundColor="#4a4949d6"
          borderColor="#4a4949d6"
          isHover={true}
        />
      </div>
      <div className="confirmCardDiv flex flex-col justify-center-safe text-center items-center">
        <IconsInsideCircle
          icon={<FaCheck color="white" size={25} />}
          iconSize="40px"
          iconCircleBackgroundColor="#00882fc2"
          borderColor="white"
        />
        <h4 className="py-5 text-2xl text-white font-semibold text-nowrap ">
          Boarded Successfully
        </h4>
      </div>
    </div>
  );
};
export default ScannedStatusConfirm;
