import AvatarGroup from "../../components/avatar-group";
import CategoryCard from "../../components/category-card";
import ItemCard from "../../components/item-card";
import Rating from "../../components/rating";

function Home() {
  return (
    <div className="min-h-[70vh] w-full py-10 flex flex-col gap-16">
      <section className="flex flex-row w-full">
        <div className="flex w-1/2 items-center justify-start">
          <div className="flex flex-col gap-5 w-[80%]">
            <div className="text-base font-semibold uppercase py-1 px-3 text-[#36D995] w-fit bg-[#36D9951A] rounded-full">
              New Collection 2026
            </div>
            <div className="flex flex-col gap-3 text-6xl">
              <div className="font-bold ">Shop smart,</div>
              <div className="font-bold w-fit bg-gradient-to-r from-[#36d99598] to-green-500 bg-clip-text text-transparent">
                live better.
              </div>
            </div>
            <div className="text-xl text-gray-500">
              Discover our curated collection of everyday essentials designed
              for modern living. Minimalist aesthetics meets maximum utility.
            </div>
            <div className="flex flex-row gap-5 font-semibold text-xl pb-10 border-b-2 border-gray-100">
              <button
                className="px-7 py-2 rounded-[20px] bg-[#36D995] text-white hover:bg-[#2cb87b] flex flex-row gap-2 h-full items-center justify-center transition-all duration-300 hover:-translate-y-1"
                type="button"
              >
                Buy Now
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>

              <button
                className="px-7 py-2 rounded-[20px] bg-white text-black border hover:bg-gray-50 transition-colors duration-300"
                type="button"
              >
                View Lookbook
              </button>
            </div>
            <div className="flex flex-row gap-5 w-[60%] h-20 mt-10">
              <AvatarGroup count={3} />
              <div className="w-[70%] h-full flex flex-col gap-4">
                <div className="h-1/2 font-semibold text-xl">
                  12k+ Happy Shoppers
                </div>
                <div className="h-1/2 w-full">
                  <Rating n={5} m={6} />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex w-1/2 h-[70vh]">
          <div className="relative w-full h-full overflow-hidden rounded-[70px] shadow-gray-400 shadow-2xl group">
            <img
              className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.05]"
              src="img/main_01.png"
            />
            <div className="absolute w-[50%] h-28 right-10 bottom-10 rounded-3xl bg-white flex flex-row gap-5 items-center px-5">
              <div className="h-[70%] aspect-square flex rounded-3xl overflow-hidden shrink-0">
                <img
                  src="img/chair_01.png"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-[70%] flex flex-col gap-2 justify-center">
                <div className="text-gray-300 font-semibold">Featured</div>
                <div className="font-bold">Eames Style Lounge</div>
                <div className="text-[#36D995] font-semibold">$320.00</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="h-[30vh] w-full flex flex-col">
        <div className="w-full h-[30%] flex flex-row justify-between items-center">
          <div className="font-bold text-2xl">Shop by Category</div>
          <div className="font-bold text-base flex flex-row gap-2 text-[#36D995] justify-center items-center hover:cursor-pointer border-b border-[#fff0] hover:border-b-[#36d995a2] transition-all duration-300 ease-in-out">
            View All
            <span className="material-symbols-outlined select-none">
              arrow_forward
            </span>
          </div>
        </div>
        <div className="w-full h-[70%] flex flex-row justify-between items-center">
          <CategoryCard
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
            icon="chair"
            label="Furniture"
          />
          <CategoryCard
            iconBg="bg-purple-50"
            iconColor="text-purple-600"
            icon="laptop_mac"
            label="Tech"
          />
          <CategoryCard
            iconBg="bg-orange-50"
            iconColor="text-orange-600"
            icon="checkroom"
            label="Apparel"
          />
          <CategoryCard
            iconBg="bg-green-50"
            iconColor="text-green-600"
            icon="potted_plant"
            label="Decor"
          />
          <CategoryCard
            iconBg="bg-pink-50"
            iconColor="text-pink-600"
            icon="diamond"
            label="Accessories"
          />
          <CategoryCard
            iconBg="bg-orange-50"
            iconColor="text-orange-600"
            icon="sunny"
            label="Summer"
          />
        </div>
      </section>
      <section className="h-[120vh] w-full flex flex-col">
        <div className="w-full mb-12 flex flex-row justify-between items-center">
          <div className="font-bold text-2xl">Trending Now</div>
          <div className="flex flex-row gap-2">
            <div className="rounded-full border w-10 h-10 flex justify-center items-center hover:cursor-pointer hover:bg-[#36D995] select-none hover:text-white transition-all duration-300">
              <span className="material-symbols-outlined">
                arrow_back_ios_new
              </span>
            </div>
            <div className="rounded-full border w-10 h-10 flex justify-center items-center hover:cursor-pointer hover:bg-[#36D995] select-none hover:text-white transition-all duration-300">
              <span className="material-symbols-outlined">
                arrow_forward_ios
              </span>
            </div>
          </div>
        </div>
        <div className="h-[70%] w-full grid grid-cols-4 grid-rows-2 grid-flow-row gap-5">
          <div className="border col-span-2 rounded-[10%] overflow-hidden group relative">
            <img
              className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-[1.05]"
              src="img/show_01.png"
              alt=""
            />
            <div className="h-full w-full absolute bg-[#00000048] bottom-0 left-0 justify-end p-10 flex flex-col gap-5">
              <div className="bg-white text-black w-fit px-3 py-1 font-semibold text-sm rounded-full">
                Editor's Pick
              </div>
              <div className="flex flex-col w-full">
                <div className="text-3xl font-bold text-white">
                  Minimalist Desk Collection
                </div>
                <div className="text-lg text-white w-[80%]">
                  Upgrade your workspace with our selection of ergonomic and
                  aesthetic essentials.
                </div>
              </div>
              <button
                className="text-black bg-white py-2 px-4 w-fit transition-all duration-300 rounded-full font-semibold text-base hover:bg-[#36D995] hover:text-white"
                type="button"
              >
                Explore Collection
              </button>
            </div>
          </div>
          <ItemCard
            img="img/item_01.png"
            iconFavorite={0}
            name="Purity Headphones"
            detail="Noise cancelling, 40h battery"
            price={249}
          />
          <ItemCard
            img="img/item_01.png"
            percent={50}
            iconFavorite={0}
            name="Purity Headphones"
            detail="Noise cancelling, 40h battery"
            price={249}
          />
          <ItemCard
            img="img/item_01.png"
            iconFavorite={0}
            name="Purity Headphones"
            detail="Noise cancelling, 40h battery"
            price={249}
          />
          <ItemCard
            img="img/item_01.png"
            percent={20}
            iconFavorite={1}
            name="Purity Headphones"
            detail="Noise cancelling, 40h battery"
            price={249}
          />
          <ItemCard
            img="img/item_01.png"
            iconFavorite={0}
            name="Purity Headphones"
            detail="Noise cancelling, 40h battery"
            price={249}
          />
          <ItemCard
            img="img/item_01.png"
            percent={20}
            iconFavorite={1}
            name="Purity Headphones"
            detail="Noise cancelling, 40h battery"
            price={249}
          />
        </div>
      </section>
    </div>
  );
}

export default Home;
