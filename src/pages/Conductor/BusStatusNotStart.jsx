import ImageInsideCircle from "../../components/ImageInsideCircle";
import PageNavBar from "../../components/PageNavBar";
import DateCard from "../../components/DateCard";
import AllHeroQuickInfoCard from "../../components/AllHeroQuickInfoCard";
import Divider from "../../components/Divider";
import StopItems from "../../components/StopItems";
import Button from "../../components/Button";
const BusStatusNotStart = () => {
  const stopsData = [
    { label: "Stop 1", time: "07:14 AM", isActive: true },
    { label: "Stop 2", time: "07:30 AM", isActive: false },
    { label: "Stop 2", time: "07:30 AM", isActive: false },
    { label: "Stop 2", time: "07:30 AM", isActive: false },
    { label: "Stop 2", time: "07:30 AM", isActive: false },
    { label: "Stop 2", time: "07:30 AM", isActive: false },
    { label: "Stop 2", time: "07:30 AM", isActive: false },
    { label: "Stop 3", time: "07:45 AM", isActive: false },
    { label: "Stop 4", time: "08:00 AM", isActive: false },
  ];
  return (
    <div className="flex flex-col justify-center gap-2 mt-2">
      {/* <PageNavBar pageActiveHeading="Bus Status"/> */}
      <DateCard success={false} statusHeading="Not Started" />
      <AllHeroQuickInfoCard />
      <Divider divierHeading="Stops" />

      <div className="relative px-3 py-2 bg-black/20 rounded-md h-75 overflow-y-auto">
        {/* Timeline container */}
        <div className="relative flex flex-col gap-3  bg-ambner-400">
          {/* Vertical line */}
          <div className="absolute left-2.25 top-3 bottom-3 w-0.75 z-0 bg-green-600 rounded-full"></div>

          {stopsData.map((stop)=><StopItems label={stop.label} time={stop.time} />)}
          
        </div>
      </div>
        <Button />
    </div>
  );
};
export default BusStatusNotStart;
