function Navbar() {
  return (
    <>
      <nav className="fixed bottom-0 left-1/2 w-full max-w-md -translate-x-1/2 border-t border-gray-300 bg-white">
        <div className="flex justify-around py-2">
          <a href="home.html" className="flex flex-col items-center">
            <img
              src="icons/home.svg"
              alt=""
              className="w-10 h-10 rounded-full"
            />
            <p className="text-[#601de8] text-sm font-medium">Home</p>
          </a>
          <a href="practice.html" className="flex flex-col items-center">
            <img
              src="icons/practice.svg"
              alt=""
              className="w-10 h-10 rounded-full"
            />
            <p className="text-[#601de8] text-sm font-medium">Practice</p>
          </a>
          <a href="progress.html" className="flex flex-col items-center">
            <img
              src="icons/progress.svg"
              alt=""
              className="w-10 h-10 rounded-full"
            />
            <p className="text-[#601de8] text-sm font-medium">Progress</p>
          </a>
          <a href="more.html" className="flex flex-col items-center">
            <img
              src="icons/more.svg"
              alt=""
              className="w-10 h-10 rounded-full"
            />
            <p className="text-[#601de8] text-sm font-medium">More</p>
          </a>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
