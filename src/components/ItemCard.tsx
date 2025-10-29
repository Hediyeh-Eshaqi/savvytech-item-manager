// Imports
import React from "react";
import type { ListItem } from "../types";
import { FiEdit, FiTrash2 } from "react-icons/fi";

// Props Interface
interface ItemCardProps {
  item: ListItem;
  onEdit: (item: ListItem) => void;
  onDelete: (id: string) => void;
}

// Component
const ItemCard: React.FC<ItemCardProps> = ({ item, onEdit, onDelete }) => {
  return (
    <div className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all ">
      {/* Item Content */}
      <div className="mb-2">
        <p className="text-xs text-gray-400">{item.createdAt}</p>
        <h3 className="text-lg font-semibold text-gray-800 wrap-break-word line-clamp-1">
          {item.title}
        </h3>
        <p className="text-gray-600 wrap-break-word line-clamp-2">
          {item.subtitle}
        </p>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 mt-2">
        <button
          className="text-sm text-blue-600 hover:text-blue-800 focus:outline-none transition cursor-pointer flex items-center gap-1"
          onClick={() => onEdit(item)}
        >
          <FiEdit />
          Edit
        </button>
        <button
          className="text-sm text-red-500 hover:text-red-700 focus:outline-none transition cursor-pointer flex items-center gap-1"
          onClick={() => onDelete(item.id)}
        >
          <FiTrash2 />
          Delete
        </button>
      </div>
    </div>
  );
};

export default ItemCard;
