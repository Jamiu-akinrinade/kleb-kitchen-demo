import { motion } from "framer-motion";
import restaurantImage from "../../assets/images/about-dark.png";

function RestaurantExperience() {
  return (
    <section id="about" className="overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image Area */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="order-2 w-full overflow-hidden lg:order-1"
          >
            <div className="group relative w-full overflow-hidden rounded-2xl">
                  <img
                    src={restaurantImage}
                    alt="Restaurant interior"
                    className="h-72 w-full object-cover sm:h-80 lg:h-[450px]"
                  />

                  {/* Decorative overlay */}
                  <div className="absolute inset-0 bg-[var(--color-primary)]/0 transition duration-500 group-hover:bg-[var(--color-primary)]/5" />
                </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="order-1 lg:order-2"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--color-primary)]" />

              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
                Our Experience
              </span>
            </div>

            <h2
              id="restaurant-experience-title"
              className="max-w-xl font-serif text-4xl font-semibold leading-tight text-[var(--color-text)] sm:text-5xl"
            >
              More than a place to eat.
              <span className="block text-[var(--color-primary)]">
                A place to belong.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-[var(--color-secondary-text)]">
              Step into an atmosphere where thoughtful food, warm hospitality,
              and memorable moments come together. Every part of the
              experience is designed to make you feel welcome.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--color-muted)] sm:text-base">
              Whether you're joining us for a quiet dinner, a celebration, or
              simply a meal with friends, we want every visit to feel special.
            </p>

            <a
              href="#about"
              className="mt-8 inline-flex rounded-full bg-[var(--color-primary)] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-[var(--color-hover)]"
            >
              Discover Our Story
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default RestaurantExperience;
