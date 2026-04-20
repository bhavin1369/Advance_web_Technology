// Domain Entity: User
export class User {
  constructor(
    id,
    name,
    email,
    passwordHash,
    role = 'member',
    createdAt = new Date(),
    updatedAt = new Date()
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.passwordHash = passwordHash;
    this.role = role; // 'admin', 'librarian', 'member'
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  isAdmin() {
    return this.role === 'admin';
  }

  isLibrarian() {
    return this.role === 'librarian';
  }

  isMember() {
    return this.role === 'member';
  }
}
