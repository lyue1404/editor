import { BubbleMenu, Editor } from "@tiptap/react";

import { generalButtons } from "./buttons";
import { NodeTypeDropdown } from "./NodeTypeDropdown";
import { ColorPicker } from "./ColorPicker";
import { FontPicker } from "./FontPicker";
import { TextAlignPicker } from "./TextAlignPicker";

import "./styles.scss";

interface CustomBubbleMenuProps {
  editor: Editor;
}

export const CustomBubbleMenu: React.FC<CustomBubbleMenuProps> = ({
  editor,
}) => {
  return (
    <BubbleMenu
      editor={editor}
      className="bubble-menu"
      tippyOptions={{
        duration: 200,
        animation: "shift-toward-subtle",
        moveTransition: "transform 0.2s ease-in-out",
      }}
    >
      <NodeTypeDropdown editor={editor} />
      {generalButtons.map((btn) => {
        return (
          <button
            type="button"
            className="bubble-menu-button"
            onClick={() => btn.action(editor)}
            key={btn.tooltip}
          >
            <i className={`${btn.iconClass} scale-150`} />
          </button>
        );
      })}

      <div className="w-px h-6 bg-gray-300 mx-2" />

      <ColorPicker editor={editor} />
      <FontPicker editor={editor} />
      <TextAlignPicker editor={editor} />
    </BubbleMenu>
  );
};
