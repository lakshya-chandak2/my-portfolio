interface PageHeaderProps {
  breadcrumb: string;
  title: string;
  subtitle: string;
}

export function PageHeader({ breadcrumb, title, subtitle }: PageHeaderProps) {
  return (
    <section className="section-header no-print">
      <div className="container">
        <div className="terminal-breadcrumb">
          <span>$</span>
          <span>{breadcrumb}</span>
        </div>
        <h1 className="page-title">{title}</h1>
        <p className="page-subtitle">{subtitle}</p>
      </div>
    </section>
  );
}
