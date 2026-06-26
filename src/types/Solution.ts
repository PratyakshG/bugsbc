import { ObjectId } from "mongodb";

export default interface Solution {
  _id: ObjectId;
  issueId: ObjectId;
  submittedBy: ObjectId;
  title: string;
  rootCause: string;
  fix: string;
  explanation: string;
  attachments: string[];
  status: "SUBMITTED" | "ACCEPTED" | "REJECTED";
  createdAt: Date;
}
