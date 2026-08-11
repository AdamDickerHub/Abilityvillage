import { useEffect } from "react";

const errorId = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
  if (field.dataset.avErrorId) return field.dataset.avErrorId;
  const id = `av-field-error-${field.name || field.id || Math.random().toString(36).slice(2)}`;
  field.dataset.avErrorId = id;
  return id;
};

const fieldLabel = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
  if (field.id) {
    const explicit = document.querySelector(`label[for="${CSS.escape(field.id)}"]`);
    if (explicit?.textContent) return explicit.textContent.replace("*", "").trim();
  }
  const nearby = field.parentElement?.querySelector("label")?.textContent;
  return nearby?.replace("*", "").trim() || field.getAttribute("placeholder") || "this field";
};

/**
 * Adds accessible, visible messages beneath native required fields after a visitor
 * attempts submission. Dedicated forms can still provide more specific messages.
 */
export default function NativeFormFieldFeedback() {
  useEffect(() => {
    const onInvalid = (event: Event) => {
      const field = event.target;
      if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) return;
      if (!field.required) return;

      const id = errorId(field);
      let message = field.parentElement?.querySelector<HTMLElement>(`#${CSS.escape(id)}`);
      if (!message) {
        message = document.createElement("p");
        message.id = id;
        message.className = "av-native-field-error mt-1.5 text-xs font-medium text-red-600";
        message.setAttribute("role", "alert");
        field.insertAdjacentElement("afterend", message);
      }
      message.textContent = field.validity.valueMissing ? `Please complete ${fieldLabel(field)}.` : `Please enter a valid ${fieldLabel(field)}.`;
      field.setAttribute("aria-invalid", "true");
      const describedBy = new Set((field.getAttribute("aria-describedby") ?? "").split(" ").filter(Boolean));
      describedBy.add(id);
      field.setAttribute("aria-describedby", Array.from(describedBy).join(" "));
      field.classList.add("border-red-400", "focus:ring-red-200");
    };

    const onInput = (event: Event) => {
      const field = event.target;
      if (!(field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement)) return;
      if (!field.validity.valid) return;
      field.setAttribute("aria-invalid", "false");
      field.classList.remove("border-red-400", "focus:ring-red-200");
      field.parentElement?.querySelectorAll(".av-native-field-error").forEach((message) => message.remove());
    };

    document.addEventListener("invalid", onInvalid, true);
    document.addEventListener("input", onInput, true);
    document.addEventListener("change", onInput, true);
    return () => {
      document.removeEventListener("invalid", onInvalid, true);
      document.removeEventListener("input", onInput, true);
      document.removeEventListener("change", onInput, true);
    };
  }, []);

  return null;
}
