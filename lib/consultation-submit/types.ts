export type ConsultationAssignee = {
  userId: string;
  name: string;
  username: string;
  phone: string;
  passwordHash: string;
};

export type ConsultationRoster = {
  updatedAt: string;
  assignees: ConsultationAssignee[];
  colleagues: string[];
  customerOptions: string[];
  categories: string[];
  serviceItems: string[];
};

export type PublicConsultationOptions = {
  colleagues: string[];
  customerOptions: string[];
  categories: string[];
  serviceItems: string[];
  updatedAt: string;
};

export type PublicConsultationUser = {
  userId: string;
  name: string;
  username: string;
};

export type ConsultationReceipt = {
  submissionId: string;
  userId: string;
  customer: string;
  servedAt: string;
  questionSummary: string;
  attachmentCount: number;
  submittedAt: string;
  status: "pending" | "synced";
  syncedAt?: string;
  recordId?: string;
};

export type PendingConsultationAttachment = {
  id: string;
  name: string;
  size: number;
  contentType: string;
  objectPath: string;
};

export type PendingConsultationSubmission = {
  submissionId: string;
  userId: string;
  name: string;
  username: string;
  servedAt: string;
  customer: string;
  contact: string;
  serviceItem: string;
  category: string;
  question: string;
  answer: string;
  transferred: "是" | "否";
  transferredTo: string;
  attachments: PendingConsultationAttachment[];
  submittedAt: string;
};
