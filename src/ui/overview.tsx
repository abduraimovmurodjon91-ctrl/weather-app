interface Props {
  title: string;
  image: string;
  value?: string;
  subtitle?: string;
  temp: number
}
const Overview = ({ title, image,  value,temp, subtitle }: Props) => {
  return (
    <div className="w-[290px] flex flex-col justify-center h-[245px] rounded-[15px] p-[14px_26px] bg-[#1B1B1D]">
      <div>
        <h3 className="text-(--white) font-medium text-[16px]">{title}</h3>
        <img
          className="w-[100px] mr-auto ml-auto mt-8 h-[90px] "
          src={image}
          alt=""
        />
      </div>
      <div className="flex gap-10 mt-[44px]">
        <span className="text-[16px] flex items-center gap-2 font-semibold text-(--white)">
          {temp}
          <p className="font-normal text-[14px] text-(--gray)">{value}</p>
        </span>
        <p className="text-[14px] font-normal w-40 text-(--gray)">{subtitle}</p>
      </div>
    </div>
  );
};

export default Overview;
