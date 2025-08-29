// components/Table.tsx
import React, { useState, useMemo } from "react";
import type { ReactNode } from "react";
import {
  Table as MuiTable,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  CircularProgress,
  Typography,
  Box,
  IconButton,
} from "@mui/material";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import UnfoldMoreIcon from "@mui/icons-material/UnfoldMore";

export interface TableColumn<T> {
  key: keyof T;
  title: string;
  sortable?: boolean;
  width?: string | number;
  align?: "left" | "center" | "right";
  render?: (value: T[keyof T], record: T, index: number) => ReactNode;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  loading?: boolean;
  emptyMessage?: string;
  onRowClick?: (record: T, index: number) => void;
  rowClassName?: (record: T, index: number) => string;
}

type SortOrder = "asc" | "desc" | null;

const Table = <T extends Record<string, unknown>>({
  columns,
  data,
  loading = false,
  emptyMessage = "No data available",
  onRowClick,
  rowClassName,
}: TableProps<T>) => {
  const [sortConfig, setSortConfig] = useState<{
    key: keyof T | null;
    direction: SortOrder;
  }>({
    key: null,
    direction: null,
  });

  const handleSort = (key: keyof T) => {
    let direction: SortOrder = "asc";

    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    } else if (sortConfig.key === key && sortConfig.direction === "desc") {
      direction = null;
    }

    setSortConfig({ key: direction ? key : null, direction });
  };

  const sortedData = useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) return data;

    return [...data].sort((a, b) => {
      const aVal = a[sortConfig.key!];
      const bVal = b[sortConfig.key!];

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortConfig.direction === "asc" ? aVal - bVal : bVal - aVal;
      }

      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortConfig.direction === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }

      return 0; // fallback for non-string/number
    });
  }, [data, sortConfig]);

  const getSortIcon = (columnKey: keyof T) => {
    if (sortConfig.key !== columnKey || !sortConfig.direction) {
      return <UnfoldMoreIcon fontSize="small" sx={{ color: "text.secondary" }} />;
    }
    if (sortConfig.direction === "asc") {
      return <ArrowUpwardIcon fontSize="small" sx={{ color: "primary.main" }} />;
    }
    return <ArrowDownwardIcon fontSize="small" sx={{ color: "primary.main" }} />;
  };

  if (loading) {
    return (
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        p={4}
        component={Paper}
        elevation={1}
      >
        <CircularProgress size={28} />
      </Box>
    );
  }

  return (
    <TableContainer component={Paper} elevation={1}>
      <MuiTable>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell
                key={String(column.key)}
                align={column.align ?? "left"}
                style={{ width: column.width }}
              >
                <Box display="flex" alignItems="center">
                  <Typography variant="body2" fontWeight={600}>
                    {column.title}
                  </Typography>
                  {column.sortable && (
                    <IconButton
                      size="small"
                      onClick={() => handleSort(column.key)}
                    >
                      {getSortIcon(column.key)}
                    </IconButton>
                  )}
                </Box>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {sortedData.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                align="center"
                sx={{ py: 4, color: "text.secondary" }}
              >
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            sortedData.map((row, index) => (
              <TableRow
                key={index}
                hover
                onClick={() => onRowClick?.(row, index)}
                sx={{
                  cursor: onRowClick ? "pointer" : "default",
                }}
                className={rowClassName ? rowClassName(row, index) : ""}
              >
                {columns.map((column) => (
                  <TableCell
                    key={String(column.key)}
                    align={column.align ?? "left"}
                  >
                    {column.render
                      ? column.render(row[column.key], row, index)
                      : (row[column.key] as ReactNode)}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </MuiTable>
    </TableContainer>
  );
};

export default Table;
