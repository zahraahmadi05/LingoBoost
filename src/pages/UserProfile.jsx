import BackButton from "../components/common/BackButton";
import SunIcon from "../components/common/SunIcon";
import UserName from "../components/common/UserName";
import Navbar from "../components/common/ButtomNavigation";

function UserProfile() {
  return (
    <>
      <main className="mx-auto w-full max-w-md min-h-dvh bg-white">
        <section className="min-h-dvh flex flex-col p-6 pb-20">
          <header className="flex flex-col">
            <a href="home.html">
              <BackButton />
            </a>
            <h1 className="text-[#28053E] text-2xl">Profile</h1>
            <span className="text-[#918098] text-base">
              Your learning journey, your way
            </span>
            <div className="flex items-center gap-2 mt-4">
              <div className="flex items-center justify-center shrink-0 w-24 h-24 rounded-full">
                <img
                  src="icons/sprout-profile.png"
                  alt=""
                  className="w-24 h-24 rounded-full"
                />
              </div>
              <div className="flex flex-col">
                <UserName />
                <p className="text-[#A199A6] text-lg flex items-center gap-1">
                  Keep going
                  <SunIcon />
                </p>
              </div>
            </div>
          </header>
          <div className="border border-[#A1DA94] mt-6 rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <img
                src="icons/level.png"
                alt=""
                className="w-12 h-12 shrink-0"
              />
              <div className="flex flex-col">
                <span className="text-[#040D61] text-xl">Your Level</span>
                <p className="text-[#A39FA7] text-sm">
                  Select your current level
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4">
              <button
                type="button"
                data-level="beginner"
                className="relative flex flex-col items-center gap-1 p-1 py-4 cursor-pointer bg-[#DEF0DC] border border-[#4BDE43] rounded-2xl"
              >
                <img
                  src="icons/level-beginner.png"
                  alt=""
                  className="w-9 h-9"
                />
                <span className="text-[#070247] text-base mt-1">Beginner</span>
                <p className="text-[#A79F9F] text-xs">Just Starting</p>
                <img
                  data-check=""
                  src="icons/check.png"
                  alt=""
                  className="hidden absolute top-2 right-2 w-7 h-7 rounded-full"
                />
              </button>
              <button
                type="button"
                data-level="intermediate"
                className="relative flex flex-col items-center gap-1 px-1 py-4 cursor-pointer bg-[#D9D9F8] border border-[#6442EC] rounded-2xl"
              >
                <img
                  src="icons/level-intermediate.png"
                  alt=""
                  className="w-9 h-9"
                />
                <span className="text-[#070247] text-base mt-1">
                  Intermediate
                </span>
                <p className="text-[#A79F9F] text-xs">Building skills</p>
                <img
                  data-check=""
                  src="icons/check.png"
                  alt=""
                  className="hidden absolute top-2 right-2 w-7 h-7 rounded-full"
                />
              </button>
              <button
                type="button"
                data-level="advanced"
                className="relative flex flex-col items-center gap-1 px-1 py-4 cursor-pointer bg-[#ECD2F9] border border-[#B475C6] rounded-2xl"
              >
                <img
                  src="icons/level-advanced.png"
                  alt=""
                  className="w-9 h-9"
                />
                <span className="text-[#070247] text-base mt-1">Advanced</span>
                <p className="text-[#A79F9F] text-xs">Beyond basics</p>
                <img
                  data-check=""
                  src="icons/check.png"
                  alt=""
                  className="hidden absolute top-2 right-2 w-7 h-7 rounded-full"
                />
              </button>
            </div>
          </div>
          <div className="bg-[#FFFFFF] border border-[#65CDEF] mt-6 rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center shrink-0">
                <img src="icons/calendar.png" alt="" className="w-10 h-10" />
              </div>
              <div className="flex flex-col">
                <span className="text-[#1E0367] text-xl">Join Date</span>
                <p className="text-[#A687AC] text-base">
                  You joined LingoBoost on
                </p>
              </div>
            </div>
            <div className="bg-[#CCF3F9] w-full h-12 rounded-full mt-6 flex items-center px-5 gap-4">
              <img
                src="icons/calendar-joindate.png"
                alt=""
                className="w-8 h-8 shrink-0"
              />
              <span id="join-date" className="text-lg text-[#210480]" />
              <img
                src="icons/lock.png"
                alt=""
                className="w-7 h-7 shrink-0 ml-auto"
              />
            </div>
          </div>
          <div className="bg-[#ffffff] border border-[#D585F5] mt-6 rounded-2xl p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center shrink-0">
                <img
                  src="icons/user-profile.png"
                  alt=""
                  className="w-10 h-10"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[#170398] text-xl">Your Name</span>
                <p className="text-[#A687AC] text-base">This is how you see</p>
              </div>
            </div>
            <button
              type="button"
              id="edit-name"
              className="bg-[#CCF3F9] w-full h-14 cursor-pointer rounded-xl mt-6 flex items-center px-5 text-left"
            >
              <span id="name-value" className="text-[#0D0986] text-lg">
                Friend
              </span>
              <img
                src="icons/chevron-right-profile.svg"
                alt=""
                className="w-6 h-6 shrink-0 ml-auto"
              />
            </button>
          </div>
          <Navbar />
          <div
            id="name-sheet"
            className="hidden fixed inset-0 z-50 bg-black/40"
          >
            <form
              id="name-form"
              className="absolute bottom-0 left-1/2 w-full max-w-md -translate-x-1/2 rounded-t-2xl bg-white p-4"
            >
              <div className="flex items-center justify-between">
                <label
                  htmlFor="name-input"
                  className="text-base text-[#0C317B]"
                >
                  Change your name
                </label>
                <button type="button" id="close-sheet" aria-label="Close">
                  <img
                    src="icons/close.svg"
                    alt=""
                    className="w-6 h-6 cursor-pointer"
                  />
                </button>
              </div>
              <input
                id="name-input"
                type="text"
                placeholder="Change your pretty name"
                minLength={4}
                maxLength={20}
                autoComplete="off"
                className="mt-4 w-full rounded-xl border border-[#68D8D6] px-4 py-3 text-lg text-[#0D0986] focus:outline-none focus:ring-2 focus:ring-[#5D4CF4]"
              />
              <button
                type="submit"
                className="mt-3 bg-[#5D4CF4] w-full rounded-full py-3 text-lg text-white font-medium cursor-pointer"
              >
                Save
              </button>
            </form>
          </div>
        </section>
      </main>
    </>
  );
}

export default UserProfile;
