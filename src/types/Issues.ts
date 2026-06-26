import { ObjectId } from "mongodb";

export default interface Issue {
  _id: ObjectId;
  title: string;
  description: string;
  codeSnippet?: string;
  errorMessage?: string;
  attachments: string[];
  tags: string[];
  budget: number;
  status: "OPEN" | "IN_REVIEW" | "RESOLVED" | "CLOSED";
  createdBy: ObjectId;
  acceptedSolution?: ObjectId;
  aiDiagnosis?: string;
  createdAt: Date;
  updatedAt: Date;
}
