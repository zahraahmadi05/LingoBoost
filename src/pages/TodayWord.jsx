import BackButton from "../components/common/BackButton";
import UserName from "../components/common/UserName";
import SunIcon from "../components/common/SunIcon";
import Navbar from "../components/common/ButtomNavigation";

function TodayWord() {
  return (
    <>
      <main className="mx-auto w-full max-w-md min-h-dvh bg-white">
        <section className="min-h-dvh flex flex-col p-6 pb-22">
          <header className="flex flex-col">
            <a href="home.html" className="w-fit">
              <BackButton />
            </a>
            <div className="flex items-center gap-1 mt-4">
              <UserName />
              <SunIcon />
            </div>
          </header>
          <article className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#BFC4C2] bg-white p-6">
            <h2 id="word" className="text-3xl text-[#0E0687]" />
            <span
              id="word-type"
              className="self-start rounded-full bg-[#CACDFA] px-4 py-2 text-[#3B41F4]"
            />
            <p id="word-meaning" className="text-[#3F66D0]" />
            <hr className="border-[#A89E9E]" />
            <div className="flex items-center gap-3 rounded-2xl bg-[#dce6fc] p-4">
              <img
                src="icons/quote.png"
                alt=""
                className="w-10 h-10 shrink-0"
              />
              <p id="word-example" className="text-[#0D43C0]" />
            </div>
          </article>
          <div className="flex justify-center pt-10">
            <button
              id="done-word-btn"
              type="button"
              aria-label="I got this word"
              className="cursor-pointer"
            >
              <img
                src="icons/circle-check-big.svg"
                alt=""
                className="w-15 h-15"
              />
            </button>
          </div>
          <Navbar />
        </section>
      </main>
    </>
  );
}

export default TodayWord;
