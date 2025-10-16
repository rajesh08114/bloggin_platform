export default function Features() {
  const features = [
    { title: "Markdown Support", desc: "Write posts in rich markdown format." },
    { title: "SEO Friendly", desc: "Optimized meta tags and slugs for better search ranking." },
    { title: "Dark Mode", desc: "Switch seamlessly between light and dark themes." },
    { title: "Category Filters", desc: "Organize and discover posts easily." },
  ];

  return (
    <section className="py-16 px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
      {features.map((f) => (
        <div key={f.title} className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl shadow text-center">
          <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
          <p className="text-gray-600 dark:text-gray-300">{f.desc}</p>
        </div>
      ))}
    </section>
  );
}
