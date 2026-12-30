function VocabCategory() {
  return (
    <>
      <main className="mx-auto w-full max-w-md min-h-dvh bg-white">
        <section className="flex flex-col p-6">
          <header>
            <a href="vocabulary.html">
              <BackButton />
            </a>
            <div className="mt-4 flex items-center gap-4">
              <img
                id="category-icon"
                src=""
                alt=""
                className="w-16 h-16 shrink-0"
              />
              <div className="flex flex-col gap-2">
                <h1 id="category-title" className="text-[#100695] text-3xl" />
                <span id="word-count" className="text-[#7394EF]" />
              </div>
            </div>
          </header>
          <div className="bg-[#DEE5FD] flex rounded-2xl items-center justify-between mt-6 p-4">
            <p id="category-tagline" className="text-[#0F33E6] text-lg" />
            <img id="text-icon" alt="" className="w-20 h-20 shrink-0" />
          </div>
          <ul id="word-list" className="mt-6 flex flex-col gap-4">
            <li className="relative rounded-2xl border border-[#81A7F1] bg-white p-4">
              <div
                data-content=""
                className="flex flex-col gap-2 pr-8 opacity-50"
              >
                <div className="flex items-center gap-2">
                  <h2 className="text-[#082DC0] text-lg">Variable</h2>
                  <span className="rounded-full px-3 py-0.5 text-sm bg-[#CACDFA] text-[#1F82FB]">
                    noun
                  </span>
                </div>
                <p className="text-[#5288D4]">a container for storing data</p>
                <p className="rounded-xl bg-[#DAEDF9] px-3 py-2 text-[#5676F6]">
                  “The variable holds the user’s name.”
                </p>
              </div>
              <button
                type="button"
                data-learn="variable"
                aria-pressed="true"
                aria-label="Mark Variable as learned"
                className="absolute top-1 right-1 flex h-11 w-11 cursor-pointer items-center justify-center"
              >
                <span className="flex w-8 h-8 items-center justify-center rounded-full border-2 border-[#7EDC8B]">
                  <img src="icons/check.png" alt="ckeck" className="w-6 h-6" />
                </span>
              </button>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}

export default VocabCategory;
