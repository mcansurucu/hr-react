import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DataTableEmpty } from "@/components/common/data-table-empty";
import { cn } from "@/lib/utils";

export type TableDensity = "comfortable" | "compact";

export interface DataTableColumn<T> {
  id: string;
  header: React.ReactNode;
  cell: (row: T) => React.ReactNode;
  /** Right alignment for numeric columns (tabular-nums is applied automatically). */
  align?: "left" | "right";
  className?: string;
  headClassName?: string;
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  getRowId: (row: T) => string;
  density?: TableDensity;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
}

/**
 * System-wide consistent data table. Every table uses this; spacing, header
 * separation, and density are managed in one place (PRD 06 §7 table rules).
 * When sorting/pagination is needed it can be backed by TanStack Table
 * internally — the call surface (column config) stays the same.
 */
export function DataTable<T>({
  columns,
  data,
  getRowId,
  density = "comfortable",
  emptyMessage,
  onRowClick,
}: DataTableProps<T>) {
  if (data.length === 0) {
    return <DataTableEmpty message={emptyMessage} />;
  }

  const cellY = density === "compact" ? "py-2" : "py-3.5";
  const lastIndex = columns.length - 1;

  return (
    <div className="bg-card theme-1:border-primary/15 overflow-hidden rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/60 hover:bg-muted/60 theme-1:bg-primary/5 theme-1:hover:bg-primary/5 border-b">
            {columns.map((col, i) => (
              <TableHead
                key={col.id}
                className={cn(
                  "text-muted-foreground h-10 px-4 text-[13px] font-medium",
                  i === 0 && "pl-6",
                  i === lastIndex && "pr-6",
                  col.align === "right" && "text-right",
                  col.headClassName,
                )}
              >
                {col.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row) => (
            <TableRow
              key={getRowId(row)}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={cn(
                onRowClick && "cursor-pointer",
                // Theme 1: clearer row hover wash from brand primary.
                "theme-1:hover:bg-primary/10!",
              )}
            >
              {columns.map((col, i) => (
                <TableCell
                  key={col.id}
                  className={cn(
                    cellY,
                    "px-4",
                    i === 0 && "pl-6",
                    i === lastIndex && "pr-6",
                    col.align === "right" && "text-right tabular-nums",
                    col.className,
                  )}
                >
                  {col.cell(row)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
