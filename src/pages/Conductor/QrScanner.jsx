import { useState } from "react";
import PageNavBar from "../../components/PageNavBar";
import IconsInsideCircle from "../../components/IconsInsideCircle";
import { GoArrowRight } from "react-icons/go";
const QrScanner = () => {
  const [openManual, setOpenManual] = useState(false);
  const [rollNumberFocus, setRollNumberFocus] = useState(false);
  const [rollNumber, setRollNumber] = useState("");

  const handleManuallyClick = () => {
    setOpenManual(!openManual);
  };

  const handleRollNumberFieldFocus = () => {
    setRollNumberFocus(true);
  };

  const handleManualFormSubmit = (e) => {
    e.preventDefault();
    setRollNumber("");
    setRollNumberFocus(false);
    console.log(rollNumber);
  };
  return (
    <div className="flex flex-col bg-green-500 h-auto ">
      <PageNavBar />
      <div className="bg-red-0 w-[89%] h-screen absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col gap-2 justify-center items-center ">
        <div className="w-60 h-60 bg-blue-300 rounded-md sm:w-1/2 sm:h-1/2 "></div>
        <h4
          onClick={handleManuallyClick}
          className="text-sm sm:text-2xl my-3 cursor-pointer text-red-500"
        >
          Scan? Do Manually
        </h4>
        <form action="" onSubmit={handleManualFormSubmit}>
          <div
            className={`relative bg-white w-full my-3 flex flex-col gap-2 justify-center items-center  ${openManual ? "block" : "invisible"}`}
          >
            <label
              htmlFor="Qr"
              className={`px-1.5 text-sm sm:text-base absolute ${rollNumberFocus ? "top-0  bg-white" : "top-5 sm:top-7 bg-transparent"} transition-all duration-300  translate-y-[-50%] left-[5%] font-semibold text-orange-400`}
            >
              Roll Number
            </label>
            <input
              required
              onFocus={handleRollNumberFieldFocus}
              onChange={(e) => setRollNumber(e.target.value)}
              type="text"
              name="Qr"
              id="Qr"
              value={rollNumber}
              className="text-base text-orange-400 border border-orange-400 rounded-md px-7 py-2 sm:py-4 w-full  focus:outline-none  focus:ring-orange-400"
            />
            <div className="absolute right-3 ">
              <button>
                <IconsInsideCircle
                  icon={<GoArrowRight color="black" />}
                  borderColor="orange"
                  iconCircleBackgroundColor="#ffa50069"
                />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
export default QrScanner;
