import BottomBar from "./components/BottomBar";
import PageNavBar from "./components/PageNavBar";
import BusLocationOnMap from "./pages/Conductor/BusLocationOnMap";
import BusStatusNotStart from "./pages/Conductor/BusStatusNotStart";
import ConductorInfo from "./pages/Conductor/ProfilesPages/ConductorInfo";
import QrScanner from "./pages/Conductor/QrScanner";
import ScannedStatusConfirm from "./pages/Conductor/ScannedStatusConfirm";
import ScannedStudentInfo from "./pages/Conductor/ScannedStudentInfo";

const App = () => {
  return (
    <div className="relative w-full max-w-300 min-h-screen mx-auto bg-ambedfr-300 mb-15 ">
      <div className="p-2">
      {/*//! ProfilePages */}
        {/* <PageNavBar pageActiveHeading="Profile" /> */}
        {/* <ConductorInfo /> */}
      
      {/* //! Scanned student info page */}
        {/* <PageNavBar pageActiveHeading="Student Info" />
        <ScannedStudentInfo/> */}
      


        {/* //! Scanned student confirm page */}
        {/* <PageNavBar pageActiveHeading="Status" />
        <ScannedStatusConfirm/> */}

        {/* //! Qr Scanner page */}
        {/* <PageNavBar pageActiveHeading="Scan Student" />
        <QrScanner/> */}

        {/* //! Bus status page when bus not started yet */}
        {/* <PageNavBar pageActiveHeading="Bus Status" />
        <BusStatusNotStart/> */}


        {/* //! Bus Location Map or Home Screen of Conductor */}
        <PageNavBar pageActiveHeading="Mohseen Khan" isHome={true}/>
        <BusLocationOnMap/>
        
      </div>
      <BottomBar />
    </div>
  );
};
export default App;
