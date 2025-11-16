"use client"

import { ColumnDef } from "@tanstack/react-table"
import { MoreHorizontal, ArrowUpDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { InventoryItem, InventoryStatus } from "@/types"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const getStatusBadgeVariant = (status: InventoryStatus) => {
  switch (status) {
    case 'In Stock':
      return 'default';
    case 'Low Stock':
      return 'secondary';
    case 'Out of Stock':
      return 'destructive';
    default:
      return 'outline';
  }
}

export const getInventoryColumns = (
    t: (key: string) => string, 
): ColumnDef<InventoryItem>[] => [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "sku",
    header: t('inventorySKU'),
  },
  {
    accessorKey: "productName",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          {t('inventoryProduct')}
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
        const item = row.original;
        return (
            <div>
                <div className="font-medium">{item.productName}</div>
                <div className="text-sm text-muted-foreground">{item.variantInfo}</div>
            </div>
        )
    }
  },
  {
    accessorKey: "warehouse",
    header: t('inventoryWarehouse'),
  },
  {
    accessorKey: "stock",
    header: ({ column }) => {
        return (
          <div className="text-center">
            <Button
              variant="ghost"
              onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            >
              {t('inventoryStock')}
              <ArrowUpDown className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )
      },
      cell: ({ row }) => <div className="text-center">{row.getValue("stock")}</div>
  },
  {
    accessorKey: "status",
    header: t('inventoryStatus'),
    cell: ({ row }) => {
        const status = row.getValue("status") as InventoryStatus
        let statusKey: string;
        switch(status) {
            case 'In Stock': statusKey = 'inventoryStatusInStock'; break;
            case 'Low Stock': statusKey = 'inventoryStatusLowStock'; break;
            case 'Out of Stock': statusKey = 'inventoryStatusOutOfStock'; break;
        }
        return <Badge variant={getStatusBadgeVariant(status)} className={cn(status === 'In Stock' && 'bg-green-500 hover:bg-green-500/80')}>{t(statusKey)}</Badge>
    }
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const item = row.original

      return (
        <div className="text-right">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">{t('adminOpenMenu')}</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{t('adminActions')}</DropdownMenuLabel>
              <DropdownMenuItem>{t('adjustStock')}</DropdownMenuItem>
              <DropdownMenuItem>View Product</DropdownMenuItem>
              <DropdownMenuItem>View Stock History</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )
    },
  },
]
