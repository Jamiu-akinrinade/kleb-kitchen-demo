
import { motion } from "framer-motion";

import Container from "../layout/Container";

function HomeCTA() {
  return (
    <section
      id="contact"
      className="bg-[var(--color-primary)] py-12 sm:py-16"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
           className="mx-auto max-w-xl text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/80">
            Come Dine With Us
          </p>

          <h2 className="font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Good food deserves
            <br />
            good company.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Whether you're joining us for a casual meal or a special moment,
            we're here to make every visit memorable.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-medium text-[var(--color-primary)] transition-all duration-300 hover:bg-white/90"
            >
              Explore Our Menu
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white px-6 py-3 font-medium text-white transition-all duration-300 hover:bg-white/10"
            >
              Contact Us
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default HomeCTA;
