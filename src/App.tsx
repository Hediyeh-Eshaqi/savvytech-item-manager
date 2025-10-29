// Imports
import React, { useState } from "react";
import type { ListItem } from "./types";
import Modal from "./components/Modal";
import ItemCard from "./components/ItemCard";
import { v4 as uuidv4 } from "uuid";
import { FiPlus } from "react-icons/fi";
import Button from "./components/shared/Button";

// Component
const App: React.FC = () => {
  // State
  const [items, setItems] = useState<ListItem[]>([]);
  const [editingItem, setEditingItem] = useState<ListItem | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  // Modal Controls
  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  // Create Item
  const handleCreate = (data: Omit<ListItem, "id" | "createdAt">) => {
    const newItem: ListItem = {
      id: uuidv4(),
      title: data.title,
      subtitle: data.subtitle,
      createdAt: new Date().toLocaleString(),
    };
    setItems([newItem, ...items]);
  };

  // Update Item
  const handleUpdate = (data: Omit<ListItem, "id" | "createdAt">) => {
    setItems(
      items.map((item) =>
        item.id === editingItem?.id ? { ...item, ...data } : item
      )
    );
    setEditingItem(null);
  };

  // Delete Item
  const handleDelete = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  // Open Modal in Edit Mode
  const openEditModal = (item: ListItem) => {
    setEditingItem(item);
    open();
  };

  // Render
  return (
    <div className="h-screen bg-linear-to-br from-gray-100 to-gray-200 px-4 py-6">
      {/* Main Container */}
      <div className="h-full max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-6 md:p-8 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
            🗂️ Item Manager
          </h1>
          <Button
            variant="success"
            onClick={() => {
              open();
              setEditingItem(null);
            }}
          >
            <FiPlus className="text-lg" />
            Create
          </Button>
        </div>

        {/* Item List or Empty State */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
            <img
              src="/emptyList.png"
              alt="Empty list illustration"
              className="w-42 h-42 mb-4 opacity-80"
            />
            <p className="text-center italic mb-4">
              No items yet. Start by creating your first one!
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 pt-3">
            {items.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onEdit={openEditModal}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        {/* Modal */}
        <Modal
          isOpen={isOpen}
          onClose={close}
          onSubmit={editingItem ? handleUpdate : handleCreate}
          initialData={editingItem || undefined}
        />
      </div>
    </div>
  );
};

export default App;
