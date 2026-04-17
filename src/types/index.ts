import type {
  User,
  Inventory,
  Loan,
  LoanDetail,
  Role,
  LoanStatus,
} from "@prisma/client";

export type { Role, LoanStatus };

export type UserWithoutPassword = Omit<User, "password">;

export type InventoryWithDetails = Inventory;

export type LoanWithDetails = Loan & {
  user: UserWithoutPassword;
  loanDetails: (LoanDetail & {
    inventory: Inventory;
  })[];
};

export type CartItem = {
  inventoryId: string;
  name: string;
  stock: number;
  quantity: number;
  image?: string;
};
