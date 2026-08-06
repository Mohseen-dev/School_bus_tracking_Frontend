import ImageInsideCircle from "../../components/ImageInsideCircle";
import PageNavBar from "../../components/PageNavBar";
import DateCard from "../../components/DateCard";
import AllHeroQuickInfoCard from "../../components/AllHeroQuickInfoCard";
import Divider from "../../components/Divider";
const BusStatusNotStart = () => {
  return (
    <div className="flex flex-col justify-center gap-2 mt-6">
      {/* <PageNavBar pageActiveHeading="Bus Status"/> */}
      <DateCard success={false} statusHeading="Not Started"/>
      <AllHeroQuickInfoCard/>
      <Divider divierHeading="Stops"/>
      

    </div>
  );
};
export default BusStatusNotStart;
