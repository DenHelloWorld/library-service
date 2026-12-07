export interface BorrowRecordRow {
  id: string;
  bookId: string;
  customerId: string;
  borrowedAt: Date;
  returnedAt: Date | null;
}
