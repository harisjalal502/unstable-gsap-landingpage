export default function Container({
  className = "",
  children,
  ...props
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div {...props} className={`px-60 max-lg:px-32 max-md:px-20 ${className}`}>
      {children}
    </div>
  );
}
