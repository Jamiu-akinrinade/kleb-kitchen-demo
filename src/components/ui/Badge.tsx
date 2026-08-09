interface BadgeProps {
  text: string;
}

function Badge({ text }: BadgeProps) {
  return (
    <span className="inline-flex rounded-full bg-primary px-3 py-1 text-sm font-medium text-white">
      {text}
    </span>
  );
}

export default Badge;