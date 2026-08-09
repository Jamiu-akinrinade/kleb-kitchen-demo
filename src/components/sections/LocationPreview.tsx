
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaClock,
  FaPhoneAlt,
  FaArrowRight,
} from "react-icons/fa";

interface LocationDetail {
  id: number;
  label: string;
  value: string;
  icon: React.ReactNode;
}

const locationDetails: LocationDetail[] = [
  {
    id: 1,
    label: "Location",
    value: "JB Junction, Ekosodin, Benin City, Nigeria",
    icon: <FaMapMarkerAlt />,
  },
  {
    id: 2,
    label: "Opening Hours",
    value: "Mon – Sun · 10:00 AM – 10:00 PM",
    icon: <FaClock />,
  },
  {
    id: 3,
    label: "Phone",
    value: "+234 90343437347",
    icon: <FaPhoneAlt />,
  },
];

function LocationPreview() {
  return (
    <section id="location"
      aria-labelledby="location-preview-title"
      className="bg-[var(--color-background)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-12 max-w-2xl"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
            Find Us
          </span>

          <h2
            id="location-preview-title"
            className="mt-3 font-serif text-4xl font-semibold leading-tight text-[var(--color-text)] sm:text-5xl"
          >
            Come dine with us.
          </h2>

          <p className="mt-4 text-sm leading-7 text-[var(--color-secondary-text)] sm:text-base">
            Find us in the heart of the city and come experience great food,
            warm hospitality, and a memorable atmosphere.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-stretch">
          {/* Location Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="rounded-[24px] border border-[var(--color-border)] bg-[var(--color-card)] p-6 sm:p-8"
          >
            <div className="space-y-7">
              {locationDetails.map((detail) => (
                <div key={detail.id} className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                    {detail.icon}
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                      {detail.label}
                    </p>

                    <p className="mt-1 text-sm leading-6 text-[var(--color-text)]">
                      {detail.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/location"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[var(--color-primary)] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-[var(--color-hover)] hover:text-blue-500"
            >
              Get Directions
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="min-h-[320px] overflow-hidden rounded-[24px] border border-[var(--color-border)] bg-[var(--color-surface)] sm:min-h-[400px]"
          >
            <div className="flex h-full min-h-[320px] items-center justify-center sm:min-h-[400px]">
              <div className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                  <FaMapMarkerAlt className="text-xl" />
                </div>

                <p className="mt-4 font-serif text-xl font-semibold text-[var(--color-text)]">
                  Map Preview
                </p>

                <p className="mt-2 text-sm text-[var(--color-muted)]">
                  Interactive map will be added here.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default LocationPreview;

