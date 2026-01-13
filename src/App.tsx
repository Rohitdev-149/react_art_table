import { useEffect, useRef, useState } from "react"
import type { Artwork } from "./types"

import { DataTable } from "primereact/datatable"
import type {
  DataTablePageEvent,
  DataTableSelectionMultipleChangeEvent
} from "primereact/datatable"
import { Column } from "primereact/column"
import { OverlayPanel } from "primereact/overlaypanel"
import { Button } from "primereact/button"
import { InputNumber } from "primereact/inputnumber"

function App() {
  const [artworks, setArtworks] = useState<Artwork[]>([])
  const [page, setPage] = useState(1)
  const [first, setFirst] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)

  // ✅ Global selection state (IDs only)
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set())

  // Custom selection overlay
  const [selectCount, setSelectCount] = useState<number | null>(null)
  const overlayRef = useRef<OverlayPanel>(null)

  const rowsPerPage = 12

  // 🔹 Fetch ONLY current page
  useEffect(() => {
    fetch(`https://api.artic.edu/api/v1/artworks?page=${page}`)
      .then(res => res.json())
      .then(data => {
        setArtworks(data.data)
        setTotalRecords(data.pagination.total)
      })
  }, [page])

  // 🔹 Pagination handler (CRITICAL for lazy tables)
  const onPageChange = (event: DataTablePageEvent) => {
    setFirst(event.first!)
    setPage(event.page! + 1)
  }

  // 🔹 Convert global IDs → selected rows for CURRENT page
  const selectedRows = artworks.filter(row => selectedIds.has(row.id))

  // 🔹 OPTIMIZED selection handler (O(n))
  const onSelectionChange = (
    e: DataTableSelectionMultipleChangeEvent<Artwork[]>
  ) => {
    const updated = new Set(selectedIds)

    // Remove all IDs belonging to the current page
    artworks.forEach(row => {
      updated.delete(row.id)
    })

    // Add back only selected rows from current page
    ;(e.value ?? []).forEach(row => {
      updated.add(row.id)
    })

    setSelectedIds(updated)
  }

  // 🔹 Custom select N rows (current page only)
  const applyCustomSelection = () => {
    if (!selectCount || selectCount <= 0) return

    const updated = new Set(selectedIds)
    const limit = Math.min(selectCount, artworks.length)

    for (let i = 0; i < limit; i++) {
      updated.add(artworks[i].id)
    }

    setSelectedIds(updated)
    overlayRef.current?.hide()
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Artwork Table</h2>

      {/* Custom selection trigger */}
      <Button
        label="Custom Select"
        icon="pi pi-check-square"
        onClick={(e) => overlayRef.current?.toggle(e)}
        style={{ marginBottom: "1rem" }}
      />

      {/* Custom selection overlay */}
      <OverlayPanel ref={overlayRef}>
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <InputNumber
            value={selectCount}
            onValueChange={(e) => setSelectCount(e.value ?? null)}
            min={1}
            max={artworks.length}
            placeholder="Enter number"
          />
          <Button label="Apply" onClick={applyCustomSelection} />
        </div>
      </OverlayPanel>

      <DataTable
        value={artworks}
        paginator
        rows={rowsPerPage}
        first={first}
        totalRecords={totalRecords}
        lazy
        onPage={onPageChange}
        selection={selectedRows}
        onSelectionChange={onSelectionChange}
        selectionMode="multiple"
        dataKey="id"
      >
        <Column selectionMode="multiple" headerStyle={{ width: "3rem" }} />
        <Column field="title" header="Title" />
        <Column field="place_of_origin" header="Place of Origin" />
        <Column field="artist_display" header="Artist" />
        <Column field="inscriptions" header="Inscriptions" />
        <Column field="date_start" header="Start Date" />
        <Column field="date_end" header="End Date" />
      </DataTable>
    </div>
  )
}

export default App
