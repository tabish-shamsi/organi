import Link from "next/link";

type BreadcrumbItem = {
  name: string;
  href?: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
  title: string;
};

export default function Breadcrumb({ items, title }: BreadcrumbProps) {
  return (
    <section
      className="breadcrumb-section set-bg"
      style={{
        backgroundImage: `url(/image/breadcrumb.jpg)`,
      }}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12 text-center">
            <div className="breadcrumb__text">
              <h2>{title}</h2>
              <div className="breadcrumb__option">
                {items.map((item, index) =>
                  item.href ? (
                    <Link key={index} href={item.href}>
                      {item.name}
                    </Link>
                  ) : (
                    <span key={index}>{item.name}</span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
