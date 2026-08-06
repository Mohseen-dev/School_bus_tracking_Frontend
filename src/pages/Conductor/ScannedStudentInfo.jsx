import AllHeroQuickInfoCard from "../../components/AllHeroQuickInfoCard";
import BasicInfoUniverse from "../../components/BasicInfoUniverse";
import DateCard from "../../components/DateCard";
import Divider from "../../components/Divider";
import PageNavBar from "../../components/PageNavBar";

const ScannedStudentInfo = () =>{
    return <div className="scannedStudentInfoDiv bg-red-50 mt-6">
        <DateCard success={false} statusHeading="Not Boarded"/>
        <BasicInfoUniverse/>
        <Divider divierHeading="Bus"/>
        <AllHeroQuickInfoCard/>
        <div>
            <button className="bg-[#229059] w-full text-white font-semibold my-4 border border-green-700 py-3 rounded-md">Boarded</button>
        </div>
    </div>
}
export default ScannedStudentInfo;