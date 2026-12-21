interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({ eyebrow, title, description, align = 'left' }: Props) {
  return (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} mb-12 max-w-2xl lg:mb-16`}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="display-title text-3xl leading-[1.12] sm:text-4xl lg:text-[3.2rem]">{title}</h2>
      {description && <p className="mt-5 text-base leading-7 text-slateink sm:text-lg">{description}</p>}
    </div>
  );
}
