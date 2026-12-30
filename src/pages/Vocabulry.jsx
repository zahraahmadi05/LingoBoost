import Navbar from "../components/common/ButtomNavigation";
import BookIcon from "../components/common/BookIcon";
import CategoryTitle from "../components/common/CategoryTitle";

function Vocabulary() {
  return (
    <>
      <main className="mx-auto w-full max-w-md min-h-dvh bg-white">
        <section className="min-h-dvh flex flex-col p-6 pb-22">
          <header>
            <a href="home.html" className="inline-block">
              <BackButton />
            </a>
            <div className="mt-4 flex items-center gap-4">
              <img
                src="icons/vocabulary.png"
                alt=""
                className="w-18 h-18 shrink-0"
              />
              <div>
                <h1 className="text-3xl text-[#051070]">Vocabulary</h1>
                <p className="text-lg text-[#498AC8]">Build your word bank</p>
              </div>
            </div>
          </header>
          <div className="flex bg-[#DEE5FD] rounded-2xl mt-6 items-center gap-4 p-4">
            <BookIcon />
            <div className="flex flex-col gap-2">
              <p className="text-[#2B48D6] text-base">
                Small words. <br />
                Big opportunities.
              </p>
              <p className="text-[#8A6C9D] text-sm">
                Expand your vocabulary, <br />
                Expand your world.
              </p>
            </div>
          </div>
          <CategoryTitle />
          <div id="category-grid" className="mt-4 grid grid-cols-3 gap-3" />
          <Navbar />
        </section>
      </main>
    </>
  );
}

export default Vocabulary;
