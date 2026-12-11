
import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description: string;
  actions?: ReactNode;
}

export default function PageHeader({
  title,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-bold text-[#293b4d]">
          {title}
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {actions}
      </div>
    </div>
  );
}
