
import { motion } from "framer-motion";
import {
  FaLeaf,
  FaHeart,
  FaUtensils,
  FaStar,
} from "react-icons/fa";

interface RestaurantHighlight {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const restaurantHighlights: RestaurantHighlight[] = [
  {
    id: 1,
    title: "Fresh Ingredients",
    description:
      "We carefully select quality ingredients to bring fresh and delicious flavors to every plate.",
    icon: <FaLeaf />,
  },
  {
    id: 2,
    title: "Crafted with Passion",
    description:
      "Every dish is thoughtfully prepared with attention to detail and a genuine love for great food.",
    icon: <FaHeart />,
  },
  {
    id: 3,
    title: "Expertly Prepared",
    description:
      "Our kitchen combines skill, creativity, and carefully balanced flavors to create memorable dishes.",
    icon: <FaUtensils />,
  },
  {
    id: 4,
    title: "Made for Moments",
    description:
      "From casual meals to special occasions, we create an atmosphere worth sharing with others.",
    icon: <FaStar />,
  },
];

function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-choose-us-title"
      className="bg-[var(--color-background)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
            The Difference
          </span>

          <h2
            id="why-choose-us-title"
            className="mt-3 font-serif text-4xl font-semibold leading-tight text-[var(--color-text)] sm:text-5xl"
          >
            Why Choose Us?
          </h2>

          <p className="mt-4 text-sm leading-7 text-[var(--color-secondary-text)] sm:text-base">
            We focus on the details that turn a simple meal into an experience
            worth remembering.
          </p>
        </motion.div>

        {/* Highlight Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {restaurantHighlights.map((highlight, index) => (
            <motion.article
              key={highlight.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              className="group rounded-[18px] border border-[var(--color-border)] bg-[var(--color-card)] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[var(--color-primary)]/40 hover:shadow-xl hover:shadow-black/10"
            >
              {/* Icon */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-[12px] bg-[var(--color-primary)]/10 text-[var(--color-primary)] transition-all duration-300 group-hover:bg-[var(--color-primary)] group-hover:text-white">
                <span className="text-lg">{highlight.icon}</span>
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl font-semibold text-[var(--color-text)]">
                {highlight.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--color-secondary-text)]">
                {highlight.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;

