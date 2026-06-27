export interface BudgetRange {
  minimum: number;
  maximum: number;
}

export interface Attachment {
  name: string;
  url: string;
  size: number;
  mimeType: string;
}

export interface CodeSnippet {
  id: string;
  filename: string;
  language: string;
  code: string;
}
