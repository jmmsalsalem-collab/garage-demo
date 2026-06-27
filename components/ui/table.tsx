import { cn } from "@/lib/utils";

/** Clean, minimal table kit. Logical alignment for RTL support. */

export function Table({
  children,
  minWidth = 720,
}: {
  children: React.ReactNode;
  minWidth?: number;
}) {
  return (
    <div className="overflow-x-auto">
      <table
        className="w-full text-sm tnum"
        style={{ minWidth }}
      >
        {children}
      </table>
    </div>
  );
}

export function Thead({ children }: { children: React.ReactNode }) {
  return (
    <thead>
      <tr className="border-b border-gray-200">{children}</tr>
    </thead>
  );
}

export function Th({
  children,
  end,
  center,
  className,
}: {
  children?: React.ReactNode;
  end?: boolean;
  center?: boolean;
  className?: string;
}) {
  return (
    <th
      className={cn(
        "px-5 py-3 text-xs font-medium uppercase tracking-wide text-gray-400",
        end ? "text-end" : center ? "text-center" : "text-start",
        className,
      )}
    >
      {children}
    </th>
  );
}

export function Tbody({ children }: { children: React.ReactNode }) {
  return <tbody>{children}</tbody>;
}

export function Tr({
  children,
  index,
  hover = true,
  className,
}: {
  children: React.ReactNode;
  index?: number;
  hover?: boolean;
  className?: string;
}) {
  const striped = index != null && index % 2 === 1;
  return (
    <tr
      className={cn(
        "border-b border-gray-100 last:border-0 transition-colors",
        striped && "bg-gray-50/50",
        hover && "hover:bg-gray-50",
        className,
      )}
    >
      {children}
    </tr>
  );
}

export function Td({
  children,
  end,
  center,
  mono,
  className,
}: {
  children?: React.ReactNode;
  end?: boolean;
  center?: boolean;
  mono?: boolean;
  className?: string;
}) {
  return (
    <td
      className={cn(
        "px-5 py-3.5 text-gray-600",
        end ? "text-end" : center ? "text-center" : "text-start",
        mono && "font-mono text-xs",
        className,
      )}
    >
      {children}
    </td>
  );
}
