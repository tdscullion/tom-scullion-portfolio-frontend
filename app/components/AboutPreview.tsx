import { Link } from "react-router";

const AboutPreview = () => {
  return (
    <section className="mt-12 p-10 flex flex-col md:flex-row items-center gap-8 bg-gray-900">
      <img
        src="/images/tom_scullion.png"
        alt="profile"
        className="w-32 h-32 rounded-full object-cover border-4 border-blue-500 shadow-md"
      />
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">About Me</h2>
        <p className="text-gray-200 mb-4 max-w 4xl">
          Hi, I’m Tom — a self-taught Shopify and React developer focused on
          building fast, reliable eCommerce experiences. You can learn more
          about my background and journey on my about page.
        </p>
        <Link
          to="/about"
          className="inline-block text-blue-400 hover:underline text-sm"
        >
          Learn More
        </Link>
      </div>
    </section>
  );
};

export default AboutPreview;
