import { FaGithub } from "react-icons/fa";



export default function Projects() {
  const projectList = [
    {
      name: "DevHire – Job Portal",
      desc: "A job portal with CI/CD and Kubernetes deployment.",
      img: "https://via.placeholder.com/300",
      live: "https://your-live-link.com",
      code: "https://github.com/your-repo"
    },
    {
      name: "Car Rental",
      desc: "React + Node + MongoDB full stack application.",
      img: "carrental.png",
      live: "https://carrental-phi-ochre.vercel.app",
      code: "https://github.com/praneeth2406/CARRENTAL"
    },
  ];

  return (
    <section id="projects" className="py-20 px-5">
      <h2 className="text-4xl font-bold text-center mb-10">Projects</h2>

      <div className="grid gap-8 md:grid-cols-3">
        {projectList.map((p, i) => (
          <div
            key={i}
            className="bg-gray-800 p-5 rounded-lg shadow-lg hover:scale-105 transition"
          >
            <img src={p.img} alt={p.name} className="rounded-md mb-4" />
            <h3 className="text-2xl font-semibold">{p.name}</h3>
            <p className="mt-2 text-gray-300">{p.desc}</p>

            <div className="mt-4 flex gap-4">
              <a
                href={p.live}
                target="_blank"
                className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-500"
              >
                Live
              </a>
              <a
                href={p.code}
                target="_blank"
                className="bg-black-600 px-4 py-2 rounded hover:bg-gray-500"
              >
                <FaGithub className="inline mr-2" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
