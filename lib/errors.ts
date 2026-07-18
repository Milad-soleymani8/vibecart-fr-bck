export class AppError extends Error {
  status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.name = new.target.name;
    this.status = status;
  }
}

export class AuthError extends AppError {}
export class CheckoutError extends AppError {}
