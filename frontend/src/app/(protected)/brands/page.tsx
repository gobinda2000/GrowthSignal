"use client";

import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import Modal from "@/components/ui/Modal";
import Spinner from "@/components/ui/Spinner";
import EmptyState from "@/components/ui/EmptyState";
import { apiRequest } from "@/lib/api";

type Brand = {
  id: string;
  name: string;
  created_at?: string;
};

export default function BrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
  const [nameInput, setNameInput] = useState("");

  const isEditing = useMemo(() => Boolean(editingBrand), [editingBrand]);

  const fetchBrands = async () => {
    try {
      setIsLoading(true);
      const response = await apiRequest<{ data: Brand[] }>("/brands");
      setBrands(response.data ?? []);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Load failed.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const openAddModal = () => {
    setNameInput("");
    setEditingBrand(null);
    setIsAddOpen(true);
  };

  const openEditModal = (brand: Brand) => {
    setNameInput(brand.name);
    setEditingBrand(brand);
    setIsAddOpen(true);
  };

  const closeModal = () => {
    if (isSaving) return;
    setIsAddOpen(false);
    setEditingBrand(null);
    setNameInput("");
  };

  const handleSave = async () => {
    const trimmed = nameInput.trim();
    if (!trimmed) {
      toast.error("Please enter a brand name.");
      return;
    }

    try {
      setIsSaving(true);
      if (isEditing && editingBrand) {
        await apiRequest(`/brands/${editingBrand.id}`, {
          method: "PUT",
          body: { name: trimmed },
        });
        toast.success("Brand updated.");
      } else {
        await apiRequest("/brands", {
          method: "POST",
          body: { name: trimmed },
        });
        toast.success("Brand created.");
      }
      await fetchBrands();
      closeModal();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Save failed.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (brand: Brand) => {
    const ok = window.confirm(`Delete "${brand.name}"?`);
    if (!ok) return;
    try {
      await apiRequest(`/brands/${brand.id}`, { method: "DELETE" });
      toast.success("Brand deleted.");
      setBrands((prev) => prev.filter((item) => item.id !== brand.id));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Delete failed.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Brands</h1>
          <p className="text-sm text-slate-500">
            Manage your brand list for products.
          </p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Add Brand
        </button>
      </div>

      {isLoading ? (
        <Spinner />
      ) : errorMessage ? (
        <div className="rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
          {errorMessage}
        </div>
      ) : brands.length === 0 ? (
        <EmptyState
          title="No brands yet"
          description="Create your first brand to get started."
        />
      ) : (
        <div className="space-y-3">
          {brands.map((brand) => (
            <div
              key={brand.id}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {brand.name}
                </p>
                <p className="text-xs text-slate-500">ID: {brand.id}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditModal(brand)}
                  className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(brand)}
                  className="rounded-md border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        title={isEditing ? "Edit Brand" : "Add Brand"}
        isOpen={isAddOpen}
        onClose={closeModal}
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Brand name
            </label>
            <input
              value={nameInput}
              onChange={(event) => setNameInput(event.target.value)}
              placeholder="e.g. Acme"
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-400"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={closeModal}
              className="rounded-md border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSaving ? "Saving..." : "Save"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
