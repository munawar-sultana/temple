import Image from "next/image";

interface Feature {
  title: string;
  description: string;
}

interface Project {
  title: string;
  image: string;
}

const features: Feature[] = [
  { title: "Web Development", description: "Build responsive websites easily." },
  { title: "App Design", description: "Design user-friendly mobile apps." },
  { title: "Tech Consulting", description: "Provide smart tech solutions." },
];

const projects: Project[] = [
  { title: "Project One", image: "/project1.jpg" },
  { title: "Project Two", image: "/project2.jpg" },
  { title: "Project Three", image: "/project3.jpg" },
];

export default function Home() {
  return (
    <main className="bg-gray-50 p-4">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-screen text-center bg-white rounded-2xl shadow-lg p-8 mb-8">
        <Image
          src="/logo.jpg"
          alt="Logo"
          width={150}
          height={150}
          className="rounded-full"
        />
        <h1 className="text-4xl font-bold mt-4">Your Website Name</h1>
        <p className="mt-2 text-gray-600">
          A short description about your brand or website goes here.
        </p>
      </section>

      {/* About Section */}
      <section className="max-w-4xl mx-auto my-8">
        <h2 className="text-3xl font-bold text-center mb-4">About Us</h2>
        <p className="text-gray-700 text-center">
          We are passionate about delivering top-quality digital solutions that help businesses grow. 
          Our team specializes in web development, app design, and tech consulting.
        </p>
      </section>

      {/* Services Section */}
      <section className="max-w-4xl mx-auto my-8">
        <h2 className="text-3xl font-bold text-center mb-6">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition"
            >
              <h3 className="font-semibold text-xl">{feature.title}</h3>
              <p className="mt-2 text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="max-w-4xl mx-auto my-8">
        <h2 className="text-3xl font-bold text-center mb-6">Portfolio</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-xl shadow overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                width={400}
                height={250}
                className="object-cover w-full h-48"
              />
              <h3 className="p-4 font-semibold">{project.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-2xl mx-auto my-8 bg-white rounded-xl shadow p-6">
        <h2 className="text-3xl font-bold text-center mb-4">Contact Us</h2>
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border border-gray-300 rounded px-4 py-2"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border border-gray-300 rounded px-4 py-2"
          />
          <textarea
            placeholder="Your Message"
            className="border border-gray-300 rounded px-4 py-2"
          />
          <button className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600">
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
}
