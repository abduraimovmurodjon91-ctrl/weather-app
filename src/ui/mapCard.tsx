interface Props {
  image: string;
  text: string;
  btnText: string;
}
const MapCard = ({ image, btnText, text }: Props) => {
  return (
    <div className="relative flex items-center justify-center">
      <img className="rounded-[16px] w-full" src={image} alt="" />
      <h1 className="text-[#060609] absolute bottom-90 w-[363px] font-semibold  text-[24px] rounded-[15px] bg-[#D9D9D94D]">
        {text}
      </h1>
      <button className="w-[266px] absolute bottom-25 h-[80px] rounded-[15px] bg-[#D9D9D9] font-semibold text-[24px] text-[#0F0F11]">
        {btnText}
      </button>
    </div>
  );
};

export default MapCard;
