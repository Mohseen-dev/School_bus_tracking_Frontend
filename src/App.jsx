import BottomBar from "./components/BottomBar";
import PageNavBar from "./components/PageNavBar";
import ConductorInfo from "./pages/Conductor/ProfilesPages/ConductorInfo";

const App = () => {
  return (
    <div className="relative w-full max-w-300 min-h-screen mx-auto bg-ambedfr-300 mb-15">
      <div className="p-2">
        <PageNavBar pageActiveHeading="Profile" />
        <ConductorInfo />
      </div>
      <BottomBar />
    </div>
  );
};
export default App;
