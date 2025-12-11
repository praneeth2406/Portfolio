export default function Contact() {
  return (
    <section id="contact" className="py-20 px-5 text-center bg-gray-800">
      <h2 className="text-4xl font-bold mb-6">Contact</h2>

      <p className="mb-8 text-lg">Email: dabbetpraneeth@gmail.com</p>

      <form className="max-w-lg mx-auto grid gap-4">
        <input className="p-3 rounded bg-gray-700" type="text" placeholder="Your Name" />
        <input className="p-3 rounded bg-gray-700" type="email" placeholder="Your Email" />
        <textarea className="p-3 rounded bg-gray-700" rows="4" placeholder="Message" />
        <button className="bg-blue-600 py-3 rounded hover:bg-blue-500">
          Send Message
        </button>
      </form>
    </section>
  );
}
