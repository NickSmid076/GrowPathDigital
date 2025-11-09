import { ReactNode } from "react";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  children?: ReactNode;
};

const PageIntro = ({
  eyebrow,
  title,
  description,
  actions,
  children,
}: PageIntroProps) => {
  return (
    <section className="relative overflow-hidden py-[160px]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(0,224,198,0.12),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(12,35,64,0.08),transparent_55%)]" />
      <div className="mx-auto flex w-full max-w-[960px] flex-col gap-10 px-6 md:px-12 lg:px-[120px]">
        <div className="space-y-6">
          <span className="inline-flex items-center rounded-full border border-white/25 bg-white/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.32em] text-gp-gray-light supports-blur:backdrop-blur-xl">
            {eyebrow}
          </span>
          <h1 className="text-[clamp(42px,5vw,56px)] font-semibold leading-[1.1] text-gp-navy">
            {title}
          </h1>
          <p className="max-w-3xl text-[18px] leading-[1.65] text-gp-slate">
            {description}
          </p>
          {actions && <div className="flex flex-wrap gap-4">{actions}</div>}
        </div>
        {children}
      </div>
    </section>
  );
};

export default PageIntro;
