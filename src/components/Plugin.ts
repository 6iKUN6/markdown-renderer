export interface Plugin {
  name: string;
  apply(markdown: string): string;
}