interface Props {
  country: string;
  city: string;
  weather: string;
  image: string;
  key:string
}
const Country = ({ country, city, weather, image,key }: Props) => {
  return (
    <div key={key} className="bg-[#1B1B1D] w-[297px] h-[110px] rounded-[15px] p-[16px_27px]">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-normal text-[14px] text-[#777777]">{country}</h3>
          <h1 className="text-[#FFFFFF] mt-1 pb-1 text-[20px] font-normal">{city}</h1>
          <span className="text-[#EFEFEF]  font-normal  text-[14px]">
            {weather}
          </span>
        </div>
        <div className="w-[50px] h-[50px]">
          <img className="w-full" src={image} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Country;
