export default function About() {
  return (
    <section id="about" className="py-20 px-5 bg-gray-800 text-center">
      <h2 className="text-4xl font-bold mb-6">About Me</h2>
      <p className="max-w-3xl mx-auto text-lg">
        I am a passionate developer who loves solving real-world problems.
        Skilled in Frontend, Backend, Cloud, and DevOps. I build responsive,
        scalable applications.
      </p>

      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <span className="bg-gray-700 p-4 rounded-lg">React</span>
        <span className="bg-gray-700 p-4 rounded-lg">Node.js</span>
        <span className="bg-gray-700 p-4 rounded-lg">MongoDB</span>
        <span className="bg-gray-700 p-4 rounded-lg">AWS / DevOps</span>
      </div>
    </section>
  );
}
