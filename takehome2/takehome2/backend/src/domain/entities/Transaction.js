// Domain Entity: Transaction
export class Transaction {
  constructor(
    id,
    userId,
    bookId,
    issueDate = new Date(),
    dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
    returnDate = null,
    status = 'active', // 'active', 'returned', 'overdue'
    fineAmount = 0,
    createdAt = new Date(),
    updatedAt = new Date()
  ) {
    this.id = id;
    this.userId = userId;
    this.bookId = bookId;
    this.issueDate = issueDate;
    this.dueDate = dueDate;
    this.returnDate = returnDate;
    this.status = status;
    this.fineAmount = fineAmount;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  isOverdue() {
    if (this.status !== 'active') return false;
    return new Date() > this.dueDate;
  }

  calculateFine(finePerDay = 10) {
    if (this.status !== 'active' || !this.isOverdue()) {
      return 0;
    }
    const overdueDays = Math.floor(
      (new Date() - this.dueDate) / (1000 * 60 * 60 * 24)
    );
    return overdueDays * finePerDay;
  }

  extendDueDate(days = 7) {
    this.dueDate = new Date(this.dueDate.getTime() + days * 24 * 60 * 60 * 1000);
    this.updatedAt = new Date();
  }

  markAsReturned(fineAmount = 0) {
    this.returnDate = new Date();
    this.status = 'returned';
    this.fineAmount = fineAmount;
    this.updatedAt = new Date();
  }
}
