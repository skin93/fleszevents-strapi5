type Props = {
  ariaLabel: string;
  children: React.ReactNode;
};

export default function Section({ ariaLabel, children }: Props) {
  return (
    <section aria-label={ariaLabel} className={" p-6 relative"}>
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}
