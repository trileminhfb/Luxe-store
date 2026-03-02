type ItemCardProps = {
  img: string;
  percent?: number;
  iconFavorite: number;
  name: string;
  detail: string;
  price: number;
};

const ItemCard: React.FC<ItemCardProps> = ({
  img,
  percent = 0,
  iconFavorite,
  name,
  detail,
  price,
}) => {
  const finalPrice = percent > 0 ? price * (1 - percent / 100) : price;

  return (
    <div className="border bg-white p-4 flex flex-col gap-2 w-full h-full rounded-[10%]">
      <div className="h-[70%] aspect-square overflow-hidden rounded-[10%] group relative">
        <img
          src={img}
          className="w-full h-full transition-transform duration-500 ease-in-out group-hover:scale-[1.05]"
        />

        {percent > 0 && (
          <div className="absolute top-3 left-3 text-white bg-[#EF4444] w-fit px-2 py-1 text-sm rounded-full">
            -{percent}%
          </div>
        )}

        <div className="absolute top-3 right-3 w-8 h-8 flex justify-center items-center rounded-full select-none bg-gray-200 cursor-pointer">
          <span
            className={`${
              iconFavorite === 1
                ? "material-symbols-outlined material-filled text-[#EF4444]"
                : "material-symbols-outlined text-gray-400 hover:text-[#EF4444]"
            } text-xl`}
          >
            favorite
          </span>
        </div>
      </div>

      <div className="w-full h-[30%] flex flex-col gap-2">
        <div className="flex-1 flex flex-col">
          <div className="font-semibold text-xl">{name}</div>
          <div className="text-sm text-gray-500">{detail}</div>
        </div>

        <div className="flex-1 flex flex-row items-center">
          <div className="flex flex-col flex-1">
            {percent > 0 && (
              <div className="text-sm text-gray-400 line-through">
                ${price.toFixed(2)}
              </div>
            )}

            <div className="font-semibold text-xl">
              ${finalPrice.toFixed(2)}
            </div>
          </div>

          <div className="flex flex-1 justify-end">
            <div className="w-10 h-10 justify-center text-black hover:bg-[#36D995] hover:text-white flex items-center rounded-full select-none bg-gray-200 cursor-pointer">
              <span className="material-symbols-outlined text-2xl">
                add_shopping_cart
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
