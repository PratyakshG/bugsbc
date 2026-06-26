import { ObjectId } from "mongodb";

export default interface User {
  _id: ObjectId;
  name: string;
  email: string;
  image?: string;
  bio?: string;
  role: "USER" | "ADMIN";
  skills: string[];
  rating: number;
  completedIssues: number;
  createdAt: Date;
  updatedAt: Date;
}
