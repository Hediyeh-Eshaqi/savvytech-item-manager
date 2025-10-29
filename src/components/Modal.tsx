// Imports
import { Dialog, DialogTitle, Transition } from "@headlessui/react";
import { Fragment, useState, useEffect } from "react";
import type { ListItem } from "../types";
import { FiX, FiCheck } from "react-icons/fi";
import Input from "./shared/Input";

// Zod schema for validation
import { z } from "zod";

// Define validation rules for title and subtitle
const itemSchema = z.object({
  title: z.string().min(1, "Title is required."),
  subtitle: z.string().min(1, "Subtitle is required."),
});

// Props interface
interface ModalProps {
  isOpen: boolean; // whether the modal is visible
  onClose: () => void; // function to close the modal
  onSubmit: (item: Omit<ListItem, "id" | "createdAt">) => void; // submit handler
  initialData?: ListItem; // optional data for editing
}

// component
const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}) => {
  // state
  const [title, setTitle] = useState(initialData?.title || "");
  const [subtitle, setSubtitle] = useState(initialData?.subtitle || "");

  // Field-level error messages
  const [errors, setErrors] = useState<{ title?: string; subtitle?: string }>(
    {}
  );

  // Reset form when modal opens or initialData changes
  useEffect(() => {
    setTitle(initialData?.title || "");
    setSubtitle(initialData?.subtitle || "");
    setErrors({});
  }, [initialData, isOpen]);

  // Validate both fields together and update error state
  const handleTitleChange = (value: string) => {
    setTitle(value);
    const result = itemSchema.safeParse({ title: value, subtitle });
    if (result.success) {
      setErrors({});
    } else {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors((prev) => ({ ...prev, title: fieldErrors.title?.[0] }));
    }
  };

  const handleSubtitleChange = (value: string) => {
    setSubtitle(value);
    const result = itemSchema.safeParse({ title, subtitle: value });
    if (result.success) {
      setErrors({});
    } else {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors((prev) => ({ ...prev, subtitle: fieldErrors.subtitle?.[0] }));
    }
  };

  // Final validation and submit
  const handleSubmit = () => {
    const result = itemSchema.safeParse({ title, subtitle });

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        title: fieldErrors.title?.[0],
        subtitle: fieldErrors.subtitle?.[0],
      });
      return;
    }

    onSubmit({ title, subtitle });
    onClose();
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={onClose}>
        {/* Backdrop */}
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 backdrop-blur-[1px] bg-black/10" />
        </Transition.Child>

        {/* Modal Panel */}
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                {/* Modal Title */}
                <DialogTitle className="text-xl font-bold mb-4">
                  {initialData ? "Edit Item" : "Create Item"}
                </DialogTitle>

                {/* Form Inputs */}
                <Input
                  value={title}
                  onChange={handleTitleChange}
                  placeholder="Title"
                  className="mb-2"
                  error={errors.title}
                />
                <Input
                  value={subtitle}
                  onChange={handleSubtitleChange}
                  placeholder="Subtitle"
                  className="mb-2"
                  error={errors.subtitle}
                />

                {/* Actions */}
                <div className="flex justify-end gap-2 mt-4">
                  <button
                    className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400 transition-all cursor-pointer flex items-center gap-2"
                    onClick={onClose}
                  >
                    <FiX />
                    Cancel
                  </button>
                  <button
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all cursor-pointer flex items-center gap-2"
                    onClick={handleSubmit}
                  >
                    <FiCheck />
                    {initialData ? "Update" : "Create"}
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default Modal;
