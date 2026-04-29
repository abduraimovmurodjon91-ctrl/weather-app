
interface OverViewProps {
  text: string;
  unit?:string;
  temp: string | number
}
const WeatherContent = ({ text, temp,unit }: OverViewProps) => {
  return (
    <div className="flex items-center gap-1">
      <p className="text-[#4F5658] text-[12px] font-medium">{text}</p>
      <span className="text-[#000000] font-medium text-[12px]">{temp}{unit}</span>
    </div>
  );
};

export default WeatherContent;
