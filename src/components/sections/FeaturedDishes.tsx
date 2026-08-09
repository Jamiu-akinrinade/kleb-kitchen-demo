import grilledChickenImage from "../../assets/images/grilled-dark.jpg";
import freshJollof from "../../assets/images/jollof2.jpg";
import friedRice from "../../assets/images/fried-rice.jpg";
import grilledMeat from "../../assets/images/grilledsteak.jpg";

import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface FeaturedDish {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
}

const featuredDishes: FeaturedDish[] = [
  {
    id: 1,
    name: "Signature Grilled Chicken",
    description:
      "Tender grilled chicken served with fresh herbs and our house-made sauce.",
    price: "₦4,500",
    image: grilledChickenImage,
    category: "Main Course",
  },
  {
    id: 2,
    name: "Garnish Jollof Pasta",
    description:
      "Silky pasta tossed with roasted garlic, herbs, and a rich creamy sauce.",
    price: "₦3,500",
    image: freshJollof,
    category: "Pasta",
  },
  {
    id: 3,
    name: "Chef's Special Steak",
    description:
      "Premium grilled steak finished with herbs and a delicate house seasoning.",
    price: "₦2,800",
    image: grilledMeat,
    category: "Main Course",
  },
  {
    id: 4,
    name: "Fried Rice",
    description:
      "A rich chocolate creation served with a smooth and indulgent finish.",
    price: "₦1,200",
    image: friedRice,
    category: "Dessert",
  },
];

function FeaturedDishes() {
  return (
    <section id="menu"
      aria-labelledby="featured-dishes-title"
      className="bg-[var(--color-surface)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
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
            From Our Kitchen
          </span>

          <h2
            id="featured-dishes-title"
            className="mt-3 font-serif text-4xl font-semibold leading-tight text-[var(--color-text)] sm:text-5xl"
          >
            Our Signature Dishes
          </h2>

          <p className="mt-4 text-sm leading-7 text-[var(--color-secondary-text)] sm:text-base">
            A selection of dishes crafted with fresh ingredients, bold flavors,
            and a little something extra from our kitchen.
          </p>
        </motion.div>

        {/* Dish Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDishes.map((dish, index) => (
            <motion.article
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              className="group overflow-hidden rounded-[18px] border border-[var(--color-border)] bg-[var(--color-card)] transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-black/10"
            >
              {/* Image Placeholder */}
             <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-surface)]">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-[var(--color-primary)]/0 transition duration-300 group-hover:bg-[var(--color-primary)]/5" />
              </div>

              {/* Dish Information */}
              <div className="p-5">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                    {dish.category}
                  </span>

                  <span className="font-serif text-lg font-semibold text-[var(--color-primary)]">
                    {dish.price}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-semibold text-[var(--color-text)]">
                  {dish.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[var(--color-secondary-text)]">
                  {dish.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Menu CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 text-center"
        >
          <Link
            to="/menu"
            className="inline-flex rounded-full border border-[var(--color-primary)] px-7 py-3.5 text-sm font-semibold text-[var(--color-primary)] transition duration-300 hover:bg-[var(--color-primary)] hover:text-white"
          >
            View Full Menu
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default FeaturedDishes;
