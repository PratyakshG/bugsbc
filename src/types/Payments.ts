import { ObjectId } from "mongodb";

export default interface Payment {
  _id: ObjectId;
  issueId: ObjectId;
  buyerId: ObjectId;
  solverId?: ObjectId;
  amount: number;
  platformFee: number;
  payoutAmount: number;
  status: "PENDING" | "HELD" | "RELEASED" | "REFUNDED";
  razorpayPaymentId?: string;
  createdAt: Date;
}
