import type { UserRole, UUID } from "../../../shared/types/common";

export interface UserResponse {
  id: UUID;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  username: string;
  role: UserRole;
}
