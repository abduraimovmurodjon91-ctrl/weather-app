interface Props {
  week: string;
  image: string;
  temperature: number | string
}
const WeatherCard = ({ week, image, temperature }: Props) => {
  return (
    <div className="w-[96px] flex items-center justify-center p-[13px_30px] h-[226px] rounded-[30px] bg-[#1B1B1D]">
      <div className="flex flex-col ">
        <h3 className="text-[#E5E5E5] text-[16px] font-semibold">{week}</h3>
        <img src={image} className="w-[70px] mt-[31px]" alt="" />
        <h2 className="text-[#FDFDFD] mt-[31px] font-semibold text-[32px]">
          {temperature}
        </h2>
      </div>
    </div>
  );
};

export default WeatherCard;
