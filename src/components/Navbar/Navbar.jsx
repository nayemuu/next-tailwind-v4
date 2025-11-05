"use client";

export default function Navbar() {
  // Function to change the primary color globally
  const handleChangeColor = (color) => {
    document.documentElement.style.setProperty("--primary", color);
  };

  return (
    <div className="bg-primary text-white transition-colors duration-300">
      <div className="container flex justify-between items-center h-16">
        <div className="text-2xl font-semibold cursor-pointer">Logo</div>

        {/* Main menu */}
        <div className="flex space-x-6 text-lg">
          {/* Change to #333 */}
          <div
            className="px-4 py-3 cursor-pointer hover:bg-[#005f5f] transition"
            onClick={() => handleChangeColor("#333")}
          >
            make primary color #333
          </div>

          {/* Change to green */}
          <div
            className="px-4 py-3 cursor-pointer hover:bg-[#005f5f] transition"
            onClick={() => handleChangeColor("green")}
          >
            make primary color green
          </div>
        </div>
      </div>
    </div>
  );
}
