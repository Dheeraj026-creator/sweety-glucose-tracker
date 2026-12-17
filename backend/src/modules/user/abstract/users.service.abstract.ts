
import { AppResponse } from "../../../shared/app.response.js";

import { CreateUserDto, LoginUserDto } from '../dto/create-user.dto.js';

export abstract class AbstractUsersService {

  abstract createUser(data: CreateUserDto): Promise<AppResponse>;
abstract loginUser(data: LoginUserDto): Promise<AppResponse>;
}

