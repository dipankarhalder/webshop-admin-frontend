import { useState } from "react";
import {
	useReactTable,
	getCoreRowModel,
	getSortedRowModel,
	getFilteredRowModel,
	getPaginationRowModel,
	flexRender,
} from "@tanstack/react-table";
import {
	HiSearch,
	HiChevronUp,
	HiChevronDown,
	HiChevronLeft,
	HiChevronRight,
} from "react-icons/hi";

export default function TanStackDataTable({
	data = [],
	columns = [],
	searchPlaceholder = "Search...",
	emptyMessage = "No records found",
	initialPageSize = 10,
}) {
	const [sorting, setSorting] = useState([]);
	const [globalFilter, setGlobalFilter] = useState("");
	const [pagination, setPagination] = useState({
		pageIndex: 0,
		pageSize: initialPageSize,
	});

	const table = useReactTable({
		data,
		columns,
		state: {
			sorting,
			globalFilter,
			pagination,
		},
		onSortingChange: setSorting,
		onGlobalFilterChange: setGlobalFilter,
		onPaginationChange: setPagination,
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		getFilteredRowModel: getFilteredRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
	});

	const filteredCount = table.getFilteredRowModel().rows.length;
	const pageCount = table.getPageCount();

	return (
		<div className="tanstackTableWrap">
			<div className="tanstackToolbar">
				<div className="tanstackSearchBox">
					<HiSearch className="tanstackSearchIcon" />
					<input
						type="text"
						value={globalFilter ?? ""}
						onChange={(e) => setGlobalFilter(e.target.value)}
						placeholder={searchPlaceholder}
					/>
				</div>
				<div className="tanstackMeta">
					<span>
						{filteredCount} {filteredCount === 1 ? "record" : "records"}
					</span>
					<select
						value={table.getState().pagination.pageSize}
						onChange={(e) => table.setPageSize(Number(e.target.value))}
					>
						{[10, 25, 50].map((size) => (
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
															<HiChevronUp />
														) : sorted === "desc" ? (
															<HiChevronDown />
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
					<button
						type="button"
						className="tanstackPageBtn"
						onClick={() => table.previousPage()}
						disabled={!table.getCanPreviousPage()}
					>
						<HiChevronLeft /> Prev
					</button>
					<span className="tanstackPageInfo">
						Page {table.getState().pagination.pageIndex + 1} of {pageCount}
					</span>
					<button
						type="button"
						className="tanstackPageBtn"
						onClick={() => table.nextPage()}
						disabled={!table.getCanNextPage()}
					>
						Next <HiChevronRight />
					</button>
				</div>
			)}
		</div>
	);
}
