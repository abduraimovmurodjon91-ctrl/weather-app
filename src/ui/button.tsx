interface Props {
  icon: any;
}
const Button = ({ icon }: Props) => {
  return (
    <div className="bg-(--black) w-[50px] flex items-center justify-center rounded-3xl  h-[50px]">
      <span className="text-(--white)">{icon}</span>
    </div>
  );
};

export default Button;
