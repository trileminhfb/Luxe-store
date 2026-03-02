type CategoryCardProps = {
  iconBg: string;
  iconColor: string;
  icon: string;
  label: string;
};

const CategoryCard: React.FC<CategoryCardProps> = ({
  iconBg,
  iconColor,
  icon,
  label,
}) => {
  return (
    <div className="h-full aspect-square bg-white hover:border-gray-200 rounded-[30px] flex flex-col gap-5 justify-center items-center group hover:-translate-y-1 transition-all duration-500 ease-in-out hover:cursor-pointer hover:shadow-xl hover:shadow-gray-200">
      <div
        className={`w-[40%] aspect-square rounded-full ${iconBg} ${iconColor} group-hover:bg-[#36D995] group-hover:text-white transition-colors duration-500 ease-in-out flex justify-center items-center`}
      >
        <span className="material-symbols-outlined flex justify-center items-center w-full h-full text-4xl select-none">
          {icon}
        </span>
      </div>

      <div className="font-semibold text-xl">{label}</div>
    </div>
  );
};

export default CategoryCard;
