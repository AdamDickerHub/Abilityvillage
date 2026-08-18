export type HubProductCollectionProps = {
  title: string;
  description: string;
  queries: { label: string; query: string; note: string }[];
};

export default function HubProductCollection(_props: HubProductCollectionProps) {
  // Resource shelves are rendered centrally after each hub hero by HubResourcesShelf.
  // Existing calls are intentionally retained as no-ops while individual hubs migrate.
  return null;
}
