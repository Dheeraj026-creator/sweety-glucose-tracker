import { User } from "../models/user.model.js";

export abstract class AbstractUserSqlDao {

  abstract createUser(
    userData: Partial<User>,
  ): Promise<User>;

  abstract getUserByEmail(
    email: string,
  ): Promise<User | null>;

  abstract getUserById(
    userId: number,
  ): Promise<User | null>;

  abstract checkEmailExists(
    email: string,
  ): Promise<boolean>;
}