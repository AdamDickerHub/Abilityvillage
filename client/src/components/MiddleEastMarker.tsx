type MiddleEastMarkerProps = {
  className?: string;
};

export const MIDDLE_EAST_MARKER_SRC = "/manus-storage/middle-east-crescent-star-marker_65502aed.webp";

export default function MiddleEastMarker({ className = "h-5 w-5" }: MiddleEastMarkerProps) {
  return (
    <img
      src={MIDDLE_EAST_MARKER_SRC}
      alt=""
      aria-hidden="true"
      className={`inline-block shrink-0 rounded-full object-cover ${className}`}
    />
  );
}
