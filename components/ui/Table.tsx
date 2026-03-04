import * as React from "react";
import { cn } from "@/lib/utils";

export function Table(props: React.TableHTMLAttributes<HTMLTableElement>) {
  const { className, ...rest } = props;
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
      <table className={cn("w-full border-collapse text-sm", className)} {...rest} />
    </div>
  );
}

export function THead(props: React.HTMLAttributes<HTMLTableSectionElement>) {
  const { className, ...rest } = props;
  return <thead className={cn("bg-black/5 text-left dark:bg-white/5", className)} {...rest} />;
}

export function TH(props: React.ThHTMLAttributes<HTMLTableCellElement>) {
  const { className, ...rest } = props;
  return <th className={cn("px-3 py-2 font-medium text-black/70 dark:text-white/70", className)} {...rest} />;
}

export function TBody(props: React.HTMLAttributes<HTMLTableSectionElement>) {
  const { className, ...rest } = props;
  return <tbody className={cn("divide-y divide-black/10 dark:divide-white/10", className)} {...rest} />;
}

export function TR(props: React.HTMLAttributes<HTMLTableRowElement>) {
  const { className, ...rest } = props;
  return <tr className={cn("hover:bg-black/5 dark:hover:bg-white/5", className)} {...rest} />;
}

export function TD(props: React.TdHTMLAttributes<HTMLTableCellElement>) {
  const { className, ...rest } = props;
  return <td className={cn("px-3 py-2 align-top", className)} {...rest} />;
}
