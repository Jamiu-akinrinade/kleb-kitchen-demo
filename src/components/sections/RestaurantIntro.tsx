
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface RestaurantStat {
  value: string;
  label: string;
}

const restaurantStats: RestaurantStat[] = [
  {
    value: "10+",
    label: "Years of Craft",
  },
  {
    value: "25+",
    label: "Signature Dishes",
  },
  {
    value: "100%",
    label: "Fresh Ingredients",
  },
];

function RestaurantIntro() {
  return (
    <section
      aria-labelledby="restaurant-intro-title"
      className="bg-[var(--color-background)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--color-primary)]" />

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
                Our Story
              </span>
            </div>

            <h2
              id="restaurant-intro-title"
              className="max-w-2xl font-serif text-4xl font-semibold leading-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl"
            >
              More than a meal.
              <span className="block text-[var(--color-primary)]">
                It&apos;s an experience.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-secondary-text)] sm:text-lg">
              We believe great food brings people together. Our kitchen
              combines carefully selected ingredients, thoughtful preparation,
              and a passion for creating memorable dining experiences.
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--color-muted)] sm:text-base">
              From the first ingredient to the final plate, every detail is
              considered to give our guests something worth coming back for.
            </p>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center rounded-full bg-[var(--color-primary)] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-[var(--color-hover)]"
            >
              Discover Our Story
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="rounded-[24px] border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8">
              <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-[12px] bg-[var(--color-primary)]/10">
                <span className="text-xl text-[var(--color-primary)]">
                  ✦
                </span>
              </div>

              <h3 className="font-serif text-2xl font-semibold text-[var(--color-text)] sm:text-3xl">
                Crafted with purpose
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--color-secondary-text)]">
                A restaurant built around quality, creativity, and the simple
                pleasure of sharing exceptional food with good company.
              </p>

              <div className="mt-8 grid grid-cols-3 border-t border-[var(--color-border)] pt-6">
                {restaurantStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="border-r border-[var(--color-border)] px-2 text-center last:border-r-0"
                  >
                    <p className="font-serif text-2xl font-semibold text-[var(--color-primary)] sm:text-3xl">
                      {stat.value}
                    </p>

                    <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-[var(--color-muted)] sm:text-xs">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default RestaurantIntro;
