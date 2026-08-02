import ImageInsideCircle from "../components/ImageInsideCircle";
const ProfileBasicInfo = () => {
  return (
    <div className="ProfileBasicInfo bg-violet-500">
      <h1>Basic Info</h1>
      <div className=" bg-[#b5303099] px-2">
        <div className="imageWrapper bg-pink-300 flex flex-col justify-self-center-safe text-center items-center">
          <ImageInsideCircle />
          <h2 className="text-2xl font-semibold py-1">ABC Xharma</h2>
        </div>
        <div className="infoWrapper flex flex-col gap-2 my-2 bg-green-500 py-5">
          <div className="flex flex-col">
            <h3 className="text-sm font-semibold text-[#3b3b3b] ">Email</h3>
            <h3 className="text-[14px] font-semibold text-white">Example@google.com</h3>
          </div>
          <div className="flex flex-col">
            <h3 className="text-sm font-semibold text-[#3b3b3b] ">Contact</h3>
            <h3 className="text-[14px] font-semibold text-white">+91 2897569778</h3>
          </div>
          <div className="flex flex-col">
            <h3 className="text-sm font-semibold text-[#3b3b3b] ">Address</h3>
            <h3 className="text-[14px] font-semibold text-white">123 street , City Noida</h3>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ProfileBasicInfo;
