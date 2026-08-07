const ImageInsideCircle = ({
  size = 100,
  imgSrc = "https://static.vecteezy.com/system/resources/previews/046/010/545/original/user-icon-simple-design-free-vector.jpg",
}) => {
  return (
    <div
      style={{ width: size, height: size }}
      className="flex justify-center  items-center rounded-full border overflow-hidden"
    >
      <img className="w-full h-full object-cover" src={imgSrc} alt="user" />
    </div>
  );
};
export default ImageInsideCircle;
