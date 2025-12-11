export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-5"
    >
      <h1 className="text-4xl md:text-6xl font-bold">
        Hi, I'm <span className="text-blue-500">Praneeth</span>
      </h1>
      <p className="mt-4 text-lg md:text-xl max-w-2xl">
        I am a Full-Stack Developer skilled in React, Node.js, MongoDB & DevOps.
      </p>

      <a
        href="#projects"
        className="mt-6 px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-500"
      >
        View My Work
      </a>
    </section>
  );
}
