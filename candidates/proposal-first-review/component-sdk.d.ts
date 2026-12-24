export type ReviewComponentOperation = "readContext" | "addContext" | "openResource";
export type ReviewComponentResource = "host" | "source";
export type ReviewComponentContext = { title: string; revision: string; component: string; summary: string; resources: { id: ReviewComponentResource; label: string }[] };
export interface ReviewComponentClient {
  readonly operations: readonly ReviewComponentOperation[];
  readContext(): Promise<ReviewComponentContext>;
  addContext(): Promise<{ attached: true }>;
  openResource(resource: ReviewComponentResource): Promise<{ opened: true }>;
  resize(height: number): Promise<{ height: number }>;
  close(): void;
}
export function connectReviewComponent(): Promise<ReviewComponentClient>;
