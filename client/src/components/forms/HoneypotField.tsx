type HoneypotFieldProps = {
  value: string;
  onChange: (value: string) => void;
};

/**
 * A visually hidden, unlabeled decoy field. Screen readers and keyboard users never encounter it,
 * while basic form-filling bots commonly populate it. The server silently accepts-and-discards
 * submissions when this value is non-empty.
 */
export default function HoneypotField({ value, onChange }: HoneypotFieldProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -left-[10000px] top-auto h-px w-px overflow-hidden opacity-0">
      <label htmlFor="av-website-confirm">Leave this field blank</label>
      <input
        id="av-website-confirm"
        name="websiteConfirm"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
        tabIndex={-1}
      />
    </div>
  );
}
