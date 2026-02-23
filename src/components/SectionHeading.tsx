interface Props {
  label: string;
  className?: string;
}

const SectionHeading = ({ label, className = "" }: Props) => (
  <div className={`text-center mb-20 ${className}`}>
    <p className="text-primary uppercase tracking-[0.3em] text-xs font-medium mb-4">{label}</p>
    <div className="section-divider w-16 mx-auto" />
  </div>
);

export default SectionHeading;
