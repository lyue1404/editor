import { Editor } from "@tiptap/react";
import { useState } from "react";

interface ColorPickerProps {
  editor: Editor;
}

const colors = [
  "#000000", "#434343", "#666666", "#999999", "#B7B7B7", "#CCCCCC",
  "#D9D9D9", "#EFEFEF", "#F3F3F3", "#FFFFFF", "#FF0000", "#FF4D4D",
  "#FF5E5E", "#FF9999", "#FFCCCC", "#008000", "#00CC00",
  "#99FF99", "#CCFFCC", "#0000FF", "#3333FF", "#6666FF", "#9999FF",
  "#FF00FF", "#FF66FF", "#FF99FF", "#FFCCFF", "#800080", "#9933CC",
  "#CC66FF", "#E5CCFF", "#FF8C00", "#FFAA00", "#FFCC33", "#FFE599",
];

export const ColorPicker: React.FC<ColorPickerProps> = ({ editor }) => {
  const [isOpen, setIsOpen] = useState(false);

  const currentColor = editor.getAttributes("color").color || "#000000";

  return (
    <div className="relative">
      <button
        type="button"
        className="bubble-menu-button"
        onClick={() => setIsOpen(!isOpen)}
        title="Text Color"
      >
        <div className="flex items-center gap-1">
          <span className="i-ri-palette-line scale-125" />
          <span
            className="w-3 h-3 rounded border border-gray-300"
            style={{ backgroundColor: currentColor }}
          />
        </div>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full mt-2 left-0 bg-white rounded-lg shadow-xl border border-gray-200 p-3 z-20 w-64">
            <div className="grid grid-cols-8 gap-1">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  className="w-7 h-7 rounded border border-gray-300 hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                  onClick={() => {
                    editor.chain().focus().setColor(color).run();
                    setIsOpen(false);
                  }}
                  title={color}
                />
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-gray-200">
              <input
                type="color"
                value={currentColor}
                onChange={(e) => {
                  editor.chain().focus().setColor(e.target.value).run();
                }}
                className="w-full h-8 cursor-pointer"
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

