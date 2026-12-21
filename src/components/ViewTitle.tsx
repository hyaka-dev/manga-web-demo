import { eyebrow } from "../ui";

export function ViewTitle({
  kicker,
  title,
  description,
}: {
  kicker: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-5">
      <p className={eyebrow}>{kicker}</p>
      <h1 className="mt-2 font-editorial text-[34px] leading-tight font-bold @min-[600px]:text-[44px]">
        {title}
      </h1>
      {description && (
        <p className="mt-2 text-sm leading-relaxed text-quiet">{description}</p>
      )}
    </div>
  );
}
