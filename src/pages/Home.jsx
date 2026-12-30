import BackButton from "../components/common/BackButton";
import SunIcon from "../components/common/SunIcon";
import Navbar from "../components/common/ButtomNavigation";
import CategoryTitle from "../components/common/CategoryTitle";
import UserName from "../components/common/UserName";

function Home() {
  return (
    <>
      <main className="mx-auto w-full max-w-md min-h-dvh bg-white">
        <section className="min-h-dvh flex flex-col p-6 pb-22">
          <header className="flex items-center justify-between">
            <div className="flex flex-col">
              <a href="welcome.html">
                <BackButton />
              </a>
              <p className="text-purple-500 text-lg">Hi Dear,</p>
              <div className="flex items-center gap-1">
                <UserName />
                <SunIcon />
              </div>
            </div>
            <div className="w-10 h-10 rounded-full">
              <a href="user-profile.html">
                <img
                  src="icons/circle-user-round.svg"
                  alt="user-profile"
                  className="cursor-pointer w-10 h-10"
                />
              </a>
            </div>
          </header>
          <div className="bg-[#d5dffe] mt-4 flex p-5 rounded-2xl">
            <div className="flex-1">
              <p className="text-[#1E0B7F] text-xl font-medium">
                A new day, <br />A new word.
              </p>
              <p id="message" className="text-[#4D486C] mt-2 text-base">
                Keep going -- you're <br />
                building something great!
              </p>
              <img
                id="party-popper"
                src="icons/party-paper.png"
                alt=""
                className="w-10 h-10 mt-4 hidden"
              />
            </div>
            <div className="flex flex-col items-end justify-between shrink-0">
              <img
                src="icons/clover.png"
                alt="sprout-logo"
                className="w-12 h-12"
              />
              <a id="daily-btn" href="today-word.html">
                <img
                  src="icons/arrow-circle.svg"
                  alt="Open today's word"
                  className="w-10 h-10"
                />
              </a>
            </div>
          </div>
          <CategoryTitle />
          <div className="mt-4 grid grid-cols-2 gap-4">
            <a
              href="vocabulary.html"
              className="flex flex-col rounded-3xl bg-[#D8ECF9] p-4"
            >
              <img
                className="w-9 h-9"
                src="icons/vocabulary.png"
                alt="vocabulary-logo"
              />
              <h3 className="mt-2 text-[#030430]">Vocabulary</h3>
              <p className="text-[#498AC8] text-sm">Build your word bank</p>
              <img
                src="icons/circle-arrow-right.svg"
                alt="arrow-right-logo"
                className="w-9 h-10 mt-auto self-end"
              />
            </a>
            <a
              href="grammar.html"
              className="flex flex-col rounded-3xl bg-[#D8F9F0] p-4"
            >
              <img
                className="w-10 h-10"
                src="icons/grammar.png"
                alt="grammar-logo"
              />
              <h3 className="mt-2 text-[#030430]">Grammar</h3>
              <p className="text-[#498AC8] text-sm">Understand the rules</p>
              <img
                src="icons/circle-arrow-right.svg"
                alt="arrow-right-logo"
                className="w-9 h-10 mt-auto self-end"
              />
            </a>
            <a
              href="pronunciation.html"
              className="flex flex-col rounded-3xl bg-[#EDD8F9] p-4"
            >
              <img
                className="w-10 h-10"
                src="icons/headphone.png"
                alt="pronunciation-logo"
              />
              <h3 className="mt-2 text-[#030430]">Music</h3>
              <p className="text-[#498AC8] text-sm">
                Learn &amp; have some fun
              </p>
              <img
                src="icons/circle-arrow-right.svg"
                alt="arrow-right-logo"
                className="w-9 h-10 mt-auto self-end"
              />
            </a>
            <a
              href="flashcards.html"
              className="flex flex-col rounded-3xl bg-[#F9E9D8] p-4"
            >
              <img
                className="w-10 h-10"
                src="icons/flashcard.png"
                alt="flashcards-logo"
              />
              <h3 className="mt-2 text-[#030430]">Flashcards</h3>
              <p className="text-[#498AC8] text-sm">Quick review</p>
              <img
                src="icons/circle-arrow-right.svg"
                alt="arrow-right-logo"
                className="w-9 h-10 mt-auto self-end"
              />
            </a>
          </div>
          <a
            href="progress.html"
            className="mt-6 block rounded-2xl border border-[#666] p-4"
          >
            <div id="goal-progress">
              <div className="flex items-center gap-4">
                <img
                  src="icons/goal-target.png"
                  alt=""
                  className="w-11 h-11 shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-[#000850] font-medium">
                      Today's 12 words from the 504 words
                    </p>
                    <img
                      src="icons/chevron-right.svg"
                      alt=""
                      className="w-5 h-5"
                    />
                  </div>
                  <p className="text-[#081188]">Learn 12 new words</p>
                  <div className="mt-3 flex items-center gap-3" />
                  <div className="mt-3 flex items-center gap-3">
                    <div className="bg-[#F2DAF9] h-2 flex-1 rounded-full">
                      <div
                        id="goal-fill"
                        className="h-full rounded-full bg-[#000ED6]"
                      />
                    </div>
                    <span
                      id="goal-count"
                      className="shrink-0 text-[#030B33] text-xl"
                    >
                      1/12
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div id="goal-done" className="hidden">
              <div className="flex items-center gap-3">
                <img
                  src="icons/party-popper.svg"
                  alt=""
                  className="w-10 h-10 shrink-0"
                />
                <p className="text-[#000850] font-medium">
                  You learned 12 words today!🤩
                </p>
              </div>
            </div>
          </a>
          <Navbar />
        </section>
      </main>
    </>
  );
}

export default Home;
