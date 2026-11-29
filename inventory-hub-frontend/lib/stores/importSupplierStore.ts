'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ImportSupplierState {
  /** The supplier id last chosen on the purchase import page. An empty string means none. */
  lastSupplierId: string;
  setLastSupplierId: (id: string) => void;
}

export const useImportSupplierStore = create<ImportSupplierState>()(
  persist(
    (set) => ({
      lastSupplierId: '',
      setLastSupplierId: (lastSupplierId) => set({ lastSupplierId }),
    }),
    { name: 'import-last-supplier' }
  )
);
