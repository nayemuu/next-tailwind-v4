export default function Navbar() {
  return (
    <div className="bg-[#333] text-white">
      <div className="container flex justify-between items-center h-16">
        <div className="text-2xl font-semibold cursor-pointer">Logo</div>

        {/* Main menu */}
        <div className="flex space-x-6 text-lg">
          {/* Animation main group */}
          <div className="relative group">
            <div className="px-4 py-3 cursor-pointer hover:bg-[#005f5f] transition">
              Animation
            </div>

            {/* Animation dropdown */}
            <div className="absolute top-full left-0 hidden group-hover:block bg-[#222] min-w-[160px]">
              {/* Movies submenu */}
              <div className="relative group/movies">
                <div className="px-4 py-3 cursor-pointer hover:bg-[#005f5f] transition">
                  Movies ▸
                </div>

                {/* Movies submenu dropdown */}
                <div className="absolute top-0 right-full hidden group-hover/movies:block bg-[#111] min-w-[160px]">
                  <div className="px-4 py-3 hover:bg-[#005f5f] cursor-pointer">
                    Action
                  </div>
                  <div className="px-4 py-3 hover:bg-[#005f5f] cursor-pointer">
                    Comedy
                  </div>
                </div>
              </div>

              {/* Series submenu */}
              <div className="relative group/series">
                <div className="px-4 py-3 cursor-pointer hover:bg-[#005f5f] transition">
                  Series ▸
                </div>

                {/* Series submenu dropdown */}
                <div className="absolute top-0 right-full hidden group-hover/series:block bg-[#111] min-w-[160px]">
                  <div className="px-4 py-3 hover:bg-[#005f5f] cursor-pointer">
                    Anime
                  </div>

                  {/* Drama submenu */}
                  <div className="relative group/drama">
                    <div className="px-4 py-3 cursor-pointer hover:bg-[#005f5f] transition">
                      Drama ▸
                    </div>

                    {/* Drama nested submenu */}
                    <div className="absolute top-0 right-full hidden group-hover/drama:block bg-[#000] min-w-[180px]">
                      <div className="px-4 py-3 hover:bg-[#005f5f] cursor-pointer">
                        Korean Drama
                      </div>
                      <div className="px-4 py-3 hover:bg-[#005f5f] cursor-pointer">
                        Chinese Drama
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
