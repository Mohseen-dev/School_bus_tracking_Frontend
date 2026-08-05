import BottomBar from "./components/BottomBar";
import PageNavBar from "./components/PageNavBar";
import ConductorInfo from "./pages/Conductor/ProfilesPages/ConductorInfo";
import QrScanner from "./pages/Conductor/QrScanner";
import ScannedStatusConfirm from "./pages/Conductor/ScannedStatusConfirm";
import ScannedStudentInfo from "./pages/Conductor/ScannedStudentInfo";

const App = () => {
  return (
    <div className="relative w-full max-w-300 min-h-screen mx-auto bg-ambedfr-300 mb-15">
      <div className="p-2">
      {/*//! ProfilePages */}
        {/* <PageNavBar pageActiveHeading="Profile" /> */}
        {/* <ConductorInfo /> */}
      
      {/* //! Scanned student info page */}
        {/* <PageNavBar pageActiveHeading="Student Info" />
        <ScannedStudentInfo/> */}


        {/* //! Scanned student confirm page */}
        {/* <ScannedStatusConfirm/> */}

        {/* //! Qr Scanner page */}
        <QrScanner/>
        
      </div>
      <BottomBar />
    </div>
  );
};
export default App;
