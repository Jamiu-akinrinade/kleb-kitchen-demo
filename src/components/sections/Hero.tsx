import { motion } from "framer-motion";

import heroLight from "../../assets/images/rest.jpg";
import heroDark from "../../assets/images/rest.jpg";

import { useTheme } from "../../context/ThemeContext";
import Button from "../ui/Button";
import Container from "../layout/Container";

function Hero() {
  const { theme } = useTheme();

  const heroImage = theme === "dark" ? heroDark : heroLight;

  return (
    <section id ="home" className="relative overflow-hidden py-12 md:py-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="order-1 text-center lg:text-left"
          >
            <span className="inline-flex rounded-full border border-[var(--color-primary)]/30 bg-[var(--color-primary)]/10 px-4 py-2 text-sm font-medium text-[var(--color-primary)]">
              Premium Dining Experience
            </span>

            <h1 className="mt-6 font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
              Authentic Nigerian Cuisine,
              <br />
              <span className="text-[var(--color-primary)]">
                Made With Love
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base text-[var(--color-text-secondary)] sm:text-lg lg:mx-0">
              Discover handcrafted meals prepared by expert chefs using fresh,
              premium ingredients delivered straight to your table.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button>Order Now</Button>
              <Button variant="secondary">Explore Menu</Button>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -12, 0],
            }}
            transition={{
              duration: 0.8,
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className="relative order-2 mt-10 flex w-full justify-center overflow-hidden lg:mt-0 lg:justify-end"
          >
            {/* Orange Glow */}
            <div className="absolute h-72 w-72 rounded-full bg-[var(--color-primary)]/20 blur-3xl sm:h-96 sm:w-96 lg:h-[520px] lg:w-[520px]" />

            <img
              src={heroImage}
              alt="Delicious food"
              className="relative z-10 w-full max-w-[420px] object-contain sm:max-w-[500px] lg:w-[550px] lg:max-w-none"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;