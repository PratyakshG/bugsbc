import { ObjectId } from "mongodb";

export default interface Review {
  _id: ObjectId;
  issueId: ObjectId;
  reviewerId: ObjectId;
  revieweeId: ObjectId;
  rating: number;
  comment?: string;
  createdAt: Date;
}
