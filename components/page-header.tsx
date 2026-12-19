import type { ReactNode } from "react";

type PageHeaderProps = {
  title: string;
  description?: string;
  action?: ReactNode;
};

export const PageHeader = ({ title, description, action }: PageHeaderProps) => (
  <header className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
    <div className="space-y-1">
      <h1 className="text-[28px] font-normal leading-9 text-ink">{title}</h1>
      {description && <p className="text-[15px] text-ink-muted">{description}</p>}
    </div>
    {action}
  </header>
);
