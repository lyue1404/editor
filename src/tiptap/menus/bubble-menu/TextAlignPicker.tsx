import { Editor } from "@tiptap/react";
import { useState } from "react";

interface TextAlignPickerProps {
  editor: Editor;
}

const alignments = [
  { name: "左对齐", value: "left", icon: "i-ri-align-left" },
  { name: "居中", value: "center", icon: "i-ri-align-center" },
  { name: "右对齐", value: "right", icon: "i-ri-align-right" },
  { name: "两端对齐", value: "justify", icon: "i-ri-align-justify" },
];

export const TextAlignPicker: React.FC<TextAlignPickerProps> = ({ editor }) => {
  const [isOpen, setIsOpen] = useState(false);

  const currentAlign = editor.getAttributes("paragraph").textAlign ||
                       editor.getAttributes("heading").textAlign || "left";

  return (
    <div className="relative">
      <button
        type="button"
        className="bubble-menu-button"
        onClick={() => setIsOpen(!isOpen)}
        title="Text Align"
      >
        <span className={`i-ri-align-${currentAlign} scale-125`} />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full mt-2 left-0 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-20 flex flex-col">
            {alignments.map((align) => (
              <button
                key={align.value}
                type="button"
                className={`px-4 py-2 hover:bg-gray-100 transition-colors flex items-center gap-2 ${
                  currentAlign === align.value ? "bg-gray-100" : ""
                }`}
                onClick={() => {
                  editor.chain().focus().setTextAlign(align.value).run();
                  setIsOpen(false);
                }}
                title={align.name}
              >
                <span className={align.icon} />
                <span className="text-sm">{align.name}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

