type RatingProps = {
  n: number; // filled
  m: number; // total
};

const Rating: React.FC<RatingProps> = ({ n, m }) => {
  return (
    <div className="w-full flex items-center justify-between">
      {Array.from({ length: m }).map((_, i) => (
        <span
          key={i}
          className={`material-symbols-outlined text-3xl ${
            i < n ? "material-filled text-yellow-500" : "text-[#36D995]"
          }`}
        >
          star
        </span>
      ))}
    </div>
  );
};

export default Rating;
