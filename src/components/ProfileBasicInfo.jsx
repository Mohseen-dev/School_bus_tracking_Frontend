import ImageInsideCircle from "../components/ImageInsideCircle";
const ProfileBasicInfo = () => {
  return (
    <div className="ProfileBasicInfo my-3">
      <h1 className="text-2xl font-semibold py-3">Basic Info</h1>
      <div className="bg-black/20 px-2 py-3 rounded-md">
        <div className="imageWrapper -pink-300 flex flex-col justify-self-center-safe text-center items-center">
          <ImageInsideCircle />
          <h2 className="text-xl font-semibold py-1">ABC Xharma</h2>
        </div>
        <div className="infoWrapper flex flex-col gap-2 my-2 py-5">
          <div className="flex flex-col">
            <h3 className="text-base font-semibold text-gray-600 ">Email</h3>
            <h3 className="text-base font-semibold text-black">
              Example@google.com
            </h3>
          </div>
          <div className="flex flex-col">
            <h3 className="text-base font-semibold text-gray-600 ">Contact</h3>
            <h3 className="text-base font-semibold text-black">
              +91 2897569778
            </h3>
          </div>
          <div className="flex flex-col">
            <h3 className="text-base font-semibold text-gray-600 ">Address</h3>
            <h3 className="text-base font-semibold text-black">
              123 street , City Noida
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProfileBasicInfo;
