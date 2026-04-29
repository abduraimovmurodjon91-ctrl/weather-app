interface Props {
  title: string;
  className: string
}
const Title = ({ title,className }: Props) => {
  return (
    <div>
      <h3 className={`${className}  font-normal text-[20px]`}>
        {title}
      </h3>
    </div>
  );
};

export default Title;
