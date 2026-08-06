import { FaCalendarDays } from "react-icons/fa6";

const DateCard = ({success,statusHeading}) => {
  return (
    <div className="dateCardDiv mt-4 mb-4 p-1.5 flex gap-2 bg-black/20 rounded-md justify-between text-center items-center">
      <div className="flex gap-2.5 justify-center items-center">
        <div className="dateCalendarIconDiv ">
          <FaCalendarDays size={25} color="gray" />
        </div>
        <div className="dateValueDiv flex gap-1 justify-baseline items-baseline bg-amber-d500">
          <h3 className="dateDay  text-2xl font-semibold">Fri</h3>
          <h3 className="dateExactualDate  text-lg ">,</h3>
          <h3 className="dateExactualDate  text-lg ">12</h3>
          <h3 className="dateMonth text-lg">Apr</h3>
          <h3 className="dateYear  text-lg">2026</h3>
        </div>
      </div>
      <div className={`${success ? "border-green-400 bg-[#366036]" :" border-red-400 bg-[#724664]"} dateCardStudentStatusDiv border-2 items-center text-center rounded-md px-3 py-1`}>
        <h3 className={`${success ? 'text-green-400' : 'text-red-400'} statusHeading text-sm font-medium text-center`}>
          {statusHeading}
        </h3>
      </div>
    </div>
  );
};
export default DateCard;
