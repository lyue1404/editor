import { Editor } from "@tiptap/react";
import { useState } from "react";

interface FontPickerProps {
  editor: Editor;
}

const fonts = [
  { name: "默认字体", value: "" },
  { name: "黑体", value: "SimHei" },
  { name: "宋体", value: "SimSun" },
  { name: "微软雅黑", value: "Microsoft YaHei" },
  { name: "楷体", value: "KaiTi" },
  { name: "仿宋", value: "FangSong" },
  { name: "Arial", value: "Arial" },
  { name: "Times New Roman", value: "Times New Roman" },
  { name: "Georgia", value: "Georgia" },
  { name: "Verdana", value: "Verdana" },
  { name: "Courier New", value: "Courier New" },
  { name: "Impact", value: "Impact" },
];

export const FontPicker: React.FC<FontPickerProps> = ({ editor }) => {
  const [isOpen, setIsOpen] = useState(false);

  const currentFont = editor.getAttributes("fontFamily").fontFamily || "";

  return (
    <div className="relative">
      <button
        type="button"
        className="bubble-menu-button flex items-center gap-1 min-w-[100px]"
        onClick={() => setIsOpen(!isOpen)}
        title="Font Family"
      >
        <span className="i-ri-font-size scale-125" />
        <span className="text-sm truncate max-w-[70px]" style={{ fontFamily: currentFont || 'inherit' }}>
          {fonts.find(f => f.value === currentFont)?.name || "字体"}
        </span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute top-full mt-2 left-0 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-20 w-40 max-h-64 overflow-y-auto">
            {fonts.map((font) => (
              <button
                key={font.value}
                type="button"
                className={`w-full px-4 py-2 text-left hover:bg-gray-100 transition-colors text-sm ${
                  currentFont === font.value ? "bg-gray-100" : ""
                }`}
                style={{ fontFamily: font.value || 'inherit' }}
                onClick={() => {
                  if (font.value) {
                    editor.chain().focus().setFontFamily(font.value).run();
                  } else {
                    editor.chain().focus().unsetFontFamily().run();
                  }
                  setIsOpen(false);
                }}
              >
                {font.name}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};


