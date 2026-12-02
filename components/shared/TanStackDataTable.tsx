import { useState } from "react";
import {
	useReactTable,
	getCoreRowModel,
	getSortedRowModel,
	getFilteredRowModel,
	getPaginationRowModel,
	flexRender,
} from "@tanstack/react-table";
import type { PaginationState, SortingState } from "@tanstack/react-table";
import { Search, ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from "@/ui/wsIcons";
import { WsIcon, Button } from "@/ui";
import type { TanStackDataTableProps } from "@/types";

export default function TanStackDataTable<TRecord extends object>({
	data,
	columns,
	searchPlaceholder = "Search...",
	emptyMessage = "No records found",
	initialPageSize = 10,
	serverPagination,
}: TanStackDataTableProps<TRecord>) {
	const [sorting, setSorting] = useState<SortingState>([]);
	const [globalFilter, setGlobalFilter] = useState("");
	const [pagination, setPagination] = useState<PaginationState>({
		pageIndex: 0,
		pageSize: initialPageSize,
	});

	const isManualPagination = Boolean(serverPagination);
	const currentPagination: PaginationState = serverPagination
		? {
				pageIndex: serverPagination.pageIndex,
				pageSize: serverPagination.pageSize,
			}
		: pagination;

	const table = useReactTable<TRecord>({
		data,
		columns,
		manualPagination: isManualPagination,
		pageCount: serverPagination?.pageCount,
		state: {
			sorting,
			globalFilter,
			pagination: currentPagination,
		},
		onSortingChange: setSorting,
		onGlobalFilterChange: setGlobalFilter,
		onPaginationChange: (updater) => {
			if (serverPagination) {
				const next =
					typeof updater === "function" ? updater(currentPagination) : updater;
				if (next.pageSize !== currentPagination.pageSize) {
					serverPagination.onPageSizeChange(next.pageSize);
				} else if (next.pageIndex !== currentPagination.pageIndex) {
					serverPagination.onPageChange(next.pageIndex);
				}
				return;
			}
			setPagination(updater);
		},
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
	});

	const filteredCount = table.getFilteredRowModel().rows.length;
	const displayCount =
		serverPagination && !globalFilter ? serverPagination.totalCount : filteredCount;
	const pageCount = serverPagination
		? serverPagination.pageCount
		: table.getPageCount();

	return (
		<div className="tanstackTableWrap">
			<div className="tanstackToolbar">
				<div className="tanstackSearchBox">
					<WsIcon icon={Search} className="tanstackSearchIcon" />
					<input
						type="text"
						value={globalFilter}
						onChange={(e) => setGlobalFilter(e.target.value)}
						placeholder={searchPlaceholder}
					/>
				</div>
				<div className="tanstackMeta">
					<span>
						{displayCount} {displayCount === 1 ? "record" : "records"}
						{serverPagination?.isFetching ? " (loading...)" : ""}
					</span>
					<select
						value={currentPagination.pageSize}
						onChange={(e) => {
							const nextSize = Number(e.target.value);
							if (serverPagination) {
								serverPagination.onPageSizeChange(nextSize);
							} else {
								table.setPageSize(nextSize);
							}
						}}
					>
						{[10, 25, 50, 100].map((size) => (
							<option key={size} value={size}>
								{size} / page
							</option>
						))}
					</select>
				</div>
			</div>

			<div className="tanstackTableScroll">
				<table className="tanstackTable">
					<thead>
						{table.getHeaderGroups().map((headerGroup) => (
							<tr key={headerGroup.id}>
								{headerGroup.headers.map((header) => {
									const canSort = header.column.getCanSort();
									const sorted = header.column.getIsSorted();
									return (
										<th
											key={header.id}
											className={canSort ? "sortable" : ""}
											onClick={
												canSort
													? header.column.getToggleSortingHandler()
													: undefined
											}
										>
											<div className="tanstackThInner">
												{flexRender(
													header.column.columnDef.header,
													header.getContext()
												)}
												{canSort && (
													<span className="tanstackSortIcon">
														{sorted === "asc" ? (
															<WsIcon icon={ChevronUp} />
														) : sorted === "desc" ? (
															<WsIcon icon={ChevronDown} />
														) : null}
													</span>
												)}
											</div>
										</th>
									);
								})}
							</tr>
						))}
					</thead>
					<tbody>
						{table.getRowModel().rows.length > 0 ? (
							table.getRowModel().rows.map((row) => (
								<tr key={row.id}>
									{row.getVisibleCells().map((cell) => (
										<td key={cell.id}>
											{flexRender(
												cell.column.columnDef.cell,
												cell.getContext()
											)}
										</td>
									))}
								</tr>
							))
						) : (
							<tr>
								<td colSpan={columns.length} className="tanstackEmptyCell">
									{emptyMessage}
								</td>
							</tr>
						)}
					</tbody>
				</table>
			</div>

			{pageCount > 1 && (
				<div className="tanstackPagination">
					<Button
						variant="secondary"
						className="tanstackPageBtn"
						onClick={() => table.previousPage()}
						disabled={!table.getCanPreviousPage()}
					>
						<WsIcon icon={ChevronLeft} /> Prev
					</Button>
					<span className="tanstackPageInfo">
						Page {table.getState().pagination.pageIndex + 1} of {pageCount}
					</span>
					<Button
						variant="secondary"
						className="tanstackPageBtn"
						onClick={() => table.nextPage()}
						disabled={!table.getCanNextPage()}
					>
						Next <WsIcon icon={ChevronRight} />
					</Button>
				</div>
			)}
		</div>
	);
}
