export default function Home() {
  return (
    <div className="bg-[#444]">
      <div className="container flex justify-between text-white h-full">
        <div className="flex items-center text-2xl font-semibold cursor-pointer">
          Logo
        </div>

        <div className="flex h-full text-xl leading-[22px]">
          <div className="relative group">
            <div className="px-3 py-3 cursor-pointer hover:bg-[#005f5f] transition duration-200 ease-in">
              Animation
            </div>
            <div className="absolute bg-[#333] top-full right-0 hidden group-hover:block">
              <div className="w-[150px] flex justify-center py-3 cursor-pointer hover:bg-[#005f5f] transition duration-200 ease-in">
                Movies
              </div>
              <div className="w-[150px] flex justify-center py-3 cursor-pointer hover:bg-[#005f5f] transition duration-200 ease-in">
                Series
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="px-3 py-3 cursor-pointer hover:bg-[#005f5f] transition duration-200 ease-in relative">
              Movies
            </div>

            <div className="absolute bg-[#333] top-full right-0 hidden group-hover:block">
              <div className="w-[150px] flex justify-center py-3 cursor-pointer hover:bg-[#005f5f] transition duration-200 ease-in">
                Bangla
              </div>
              <div className="w-[150px] flex justify-center py-3 cursor-pointer hover:bg-[#005f5f] transition duration-200 ease-in">
                Hindi
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
