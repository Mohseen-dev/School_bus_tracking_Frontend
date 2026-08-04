import LicenseInfo from "../../../components/LicenseInfo";
import PageNavBar from "../../../components/PageNavBar";
import ProfileBasicInfo from "../../../components/ProfileBasicInfo";
import ProfileNavBar from "../../../components/ProfileNavBar";

const ConductorInfo = () => {
  return (
    <div className="conductorInfoDiv">
      <ProfileNavBar />
      <ProfileBasicInfo />
      <LicenseInfo />
    </div>
  );
};
export default ConductorInfo;
