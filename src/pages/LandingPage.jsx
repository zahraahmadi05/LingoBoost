import BookIcon from "../components/common/BookIcon";
import Logo from "../components/common/Logo";
import Tagline from "../components/common/Tagline";
import Title from "../components/common/Title";

function LandingPage() {
  return (
    <>
      <main>
        <section className="min-h-screen flex flex-col p-6">
          <div className="flex flex-col items-center gap-4">
            <Logo />
            <Title />
            <Tagline />
            <BookIcon />
            <p className="text-center text-purple-700">
              Learn new words, improve <br />
              your grammar, and speak with <br />
              confidence -- every day.
            </p>
            <a
              className="bg-blue-700 text-2xl text-white px-10 py-3 rounded-4xl mt-auto block w-60 text-center"
              href="welcome.html"
            >
              Get Started
            </a>
          </div>
        </section>
      </main>
    </>
  );
}

export default LandingPage;
