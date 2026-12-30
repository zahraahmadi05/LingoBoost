import BackButton from "../components/common/BackButton";
import Logo from "../components/common/Logo";
import Tagline from "../components/common/Tagline";
import Title from "../components/common/Title";
import BookIcon from "../components/common/BookIcon";

function Welcome() {
  return (
    <>
      <main className="mx-auto w-full max-w-md min-h-dvh bg-white">
        <section className="min-h-dvh flex flex-col p-6">
          <a href="index.html">
            <BackButton />
          </a>
          <div className="flex-1 flex flex-col items-center justify-evenly gap-4">
            <Logo />
            <Title />
            <Tagline />
            <BookIcon />
            <p className="text-blue-800 text-2xl">Welcome Dear User</p>
            <form className="w-full flex flex-col gap-3">
              <label htmlFor="name" className="text-2xl text-blue-800">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your pretty name"
                className="w-full bg-purple-100 rounded-2xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </form>
          </div>
          <a
            id="done-btn"
            href="home.html"
            className="mt-6 block w-full text-center bg-blue-700 text-2xl text-white py-3 rounded-4xl"
          >
            Done
          </a>
        </section>
      </main>
    </>
  );
}

export default Welcome;
