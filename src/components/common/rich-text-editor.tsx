"use client";

import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import {
  Bold,
  Heading2,
  Italic,
  List,
  ListOrdered,
  Redo2,
  Undo2,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export interface RichTextEditorProps {
  /** Initial HTML (or convert plain text before passing). */
  content: string;
  placeholder?: string;
  onChange?: (html: string) => void;
  className?: string;
  editable?: boolean;
  /** Accessible name for the editable region. */
  "aria-label"?: string;
}

function ToolbarButton({
  label,
  active,
  disabled,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      disabled={disabled}
      aria-label={label}
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "text-muted-foreground",
        active && "bg-primary/10 text-primary",
      )}
    >
      {children}
    </Button>
  );
}

/**
 * Shared TipTap editor leaf — toolbar + content surface styled for HumanOre.
 * Keep feature-specific autosave / labels in the wrapping feature component.
 */
export function RichTextEditor({
  content,
  placeholder,
  onChange,
  className,
  editable = true,
  "aria-label": ariaLabel,
}: RichTextEditorProps) {
  const t = useTranslations("common");

  const editor = useEditor({
    immediatelyRender: false,
    editable,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      Placeholder.configure({
        placeholder: placeholder ?? t("editor.placeholder"),
      }),
    ],
    content,
    editorProps: {
      attributes: {
        class: cn(
          "prose prose-sm dark:prose-invert max-w-none min-h-56 px-4 py-3 focus:outline-none",
          "[&_p]:my-2 [&_ul]:my-2 [&_ol]:my-2 [&_h2]:mt-4 [&_h2]:mb-2 [&_h2]:text-base [&_h2]:font-semibold",
          "[&_h3]:mt-3 [&_h3]:mb-1.5 [&_h3]:text-sm [&_h3]:font-semibold",
        ),
        ...(ariaLabel ? { "aria-label": ariaLabel } : {}),
      },
    },
    onUpdate: ({ editor: current }) => {
      onChange?.(current.getHTML());
    },
  });

  useEffect(() => {
    if (!editor) return;
    editor.setEditable(editable);
  }, [editor, editable]);

  if (!editor) {
    return (
      <div
        className={cn(
          "bg-card min-h-72 animate-pulse rounded-xl border",
          className,
        )}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={cn(
        "bg-card overflow-hidden rounded-xl border shadow-sm ring-1 ring-foreground/[0.04]",
        className,
      )}
    >
      <div
        className="bg-muted/40 flex flex-wrap items-center gap-0.5 border-b px-2 py-1.5"
        role="toolbar"
        aria-label={t("editor.toolbar")}
      >
        <ToolbarButton
          label={t("editor.undo")}
          disabled={!editor.can().undo()}
          onClick={() => editor.chain().focus().undo().run()}
        >
          <Undo2 className="size-3.5" aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton
          label={t("editor.redo")}
          disabled={!editor.can().redo()}
          onClick={() => editor.chain().focus().redo().run()}
        >
          <Redo2 className="size-3.5" aria-hidden="true" />
        </ToolbarButton>

        <Separator orientation="vertical" className="mx-1 h-5" />

        <ToolbarButton
          label={t("editor.bold")}
          active={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold className="size-3.5" aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton
          label={t("editor.italic")}
          active={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic className="size-3.5" aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton
          label={t("editor.heading")}
          active={editor.isActive("heading", { level: 2 })}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
        >
          <Heading2 className="size-3.5" aria-hidden="true" />
        </ToolbarButton>

        <Separator orientation="vertical" className="mx-1 h-5" />

        <ToolbarButton
          label={t("editor.bulletList")}
          active={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List className="size-3.5" aria-hidden="true" />
        </ToolbarButton>
        <ToolbarButton
          label={t("editor.orderedList")}
          active={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="size-3.5" aria-hidden="true" />
        </ToolbarButton>
      </div>

      <EditorContent editor={editor} />
    </div>
  );
}

/** Convert demo/plain-text job descriptions into TipTap-friendly HTML. */
export function plainTextToEditorHtml(text: string): string {
  const blocks = text.split(/\n\n+/).filter((block) => block.trim().length > 0);
  if (blocks.length === 0) return "<p></p>";
  return blocks
    .map((block) => {
      const escaped = block
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll("\n", "<br>");
      return `<p>${escaped}</p>`;
    })
    .join("");
}
