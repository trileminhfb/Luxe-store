type AvatarGroupProps = {
  count: number;
  image?: string;
};

const AvatarGroup: React.FC<AvatarGroupProps> = ({
  count,
  image = "img/user_01.png",
}) => {
  return (
    <div className="w-[30%] h-full flex flex-row items-center -space-x-5">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="w-20 aspect-square rounded-full border-4 border-white overflow-hidden"
        >
          <img className="w-full h-full object-cover" src={image} alt="" />
        </div>
      ))}
    </div>
  );
};

export default AvatarGroup;
