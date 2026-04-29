interface Props {
  content: string;
}
const TitleBtn = ({ content }: Props) => {
  return (
    <div>
      <button className="w-[100px] h-[30px] text-(--gray) bg-(--black) hover:text-(--black) hover:bg-(--main-card) duration-300 rounded-[15px] text-(11px) font-medium">
        {content}
      </button>
    </div>
  );
};

export default TitleBtn;
