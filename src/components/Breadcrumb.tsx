import Link from "next/link";

type BreadcrumbProps = {
  /** Pages above this one, from the top down. */
  parents: { name: string; href: string }[];
  current: string;
};

const separator = "before:mx-[7px] before:content-['/'_/_'']";

export default function Breadcrumb({ parents, current }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="text-[13px] leading-[1.24] text-umber"
    >
      <ol className="flex flex-wrap gap-y-1">
        {parents.map(({ name, href }, index) => (
          <li key={href} className={index > 0 ? separator : undefined}>
            <Link href={href} className="hover:text-forest hover:underline">
              {name}
            </Link>
          </li>
        ))}
        <li aria-current="page" className={separator}>
          {current}
        </li>
      </ol>
    </nav>
  );
}
