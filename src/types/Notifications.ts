import { ObjectId } from "mongodb";

export default interface Notification {
  _id: ObjectId;
  userId: ObjectId;
  type:
    | "NEW_SOLUTION"
    | "SOLUTION_ACCEPTED"
    | "PAYMENT_RELEASED"
    | "NEW_REVIEW";
  title: string;
  read: boolean;
  createdAt: Date;
}
