# React Artwork Table – Server-Side Pagination & Persistent Selection

This project is a React + TypeScript application built as part of an internship assignment.  
It demonstrates **server-side pagination**, **persistent row selection across pages**, and **optimized state management** using PrimeReact DataTable.

---

## 🔗 Live Demo
(Add Netlify link here after deployment)

---

## 🛠 Tech Stack
- React (with Vite)
- TypeScript
- PrimeReact (DataTable, OverlayPanel)
- REST API (Art Institute of Chicago)

---

## 📌 Features

### 1. Server-Side Pagination
- Data is fetched page-by-page from the API.
- Only the current page is stored in memory.
- PrimeReact `lazy` pagination is used with proper `first` offset synchronization.

### 2. Persistent Row Selection
- Row selection is preserved across page navigation.
- Selection state is maintained using a global `Set<number>` of row IDs.
- UI selection is derived from IDs instead of storing full row objects.

### 3. Optimized Selection Logic
- Selection updates use set-based operations.
- Time complexity reduced from O(n²) to O(n).
- Clean and scalable logic suitable for large datasets.

### 4. Custom Selection Overlay
- Users can select a specific number of rows on the current page.
- Implemented using PrimeReact `OverlayPanel`.
- Respects server-side pagination constraints.

---

## 🧠 Key Design Decisions

### Why store only IDs?
- IDs are stable across pagination.
- Pre
