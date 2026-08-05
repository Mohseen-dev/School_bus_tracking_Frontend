import BasicInfoUniverse from "../../components/BasicInfoUniverse";
import DateCard from "../../components/DateCard";
import Divider from "../../components/Divider";
import PageNavBar from "../../components/PageNavBar";

const ScannedStudentInfo = () =>{
    return <div className="scannedStudentInfoDiv bg-refdd-500">
        <DateCard/>
        <BasicInfoUniverse/>
        <Divider/>
    </div>
}
export default ScannedStudentInfo;