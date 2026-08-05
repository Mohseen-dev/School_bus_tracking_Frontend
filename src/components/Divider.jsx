const Divider = () => {
  return (
    <div className="DividerWrapperDiv py-2 flex justify-center items-center">
      <div className="leftLineDiv w-20 h-px rounded-full bg-gray-500"></div>
      <div className="nameInMiddle text-sm font-semibold px-8 ">Bus</div>
      <div className="rightLineDiv w-20 h-px rounded-full bg-gray-500"></div>
    </div>
  );
};
export default Divider;
