const Divider = ({divierHeading}) => {
  return (
    <div className="DividerWrapperDiv py-2 flex justify-center items-center">
      <div className="leftLineDiv w-1/4 h-px rounded-full bg-gray-500"></div>
      <div className="nameInMiddle text-sm font-semibold px-8 ">{divierHeading}</div>
      <div className="rightLineDiv w-1/4 h-px rounded-full bg-gray-500"></div>
    </div>
  );
};
export default Divider;
