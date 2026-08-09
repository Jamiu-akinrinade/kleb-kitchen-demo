import type { ReactNode } from "react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

function SectionTitle({
  title,
  subtitle,
  children,
}: SectionTitleProps) {
  return (
    <div className="mb-12 text-center">
      <h2 className="font-heading text-4xl font-bold">{title}</h2>

      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-text-secondary">
          {subtitle}
        </p>
      )}

      {children}
    </div>
  );
}

export default SectionTitle;