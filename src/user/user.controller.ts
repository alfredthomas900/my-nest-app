import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';
import { LoggerService } from './user.logger';
import { RoleGuard } from 'src/guards/role.guard';

/*
 * @Get('all')    // GET /user/all
 * @Get(':id')    // GET /user/:id - dynamic segment
 * @Post()        // POST /user
 * @Put(':id)     // PUT /user/:id
 * @Delete(':id)  // DELETE /user/:id
 */

/* NOTE: Static routes must come before dynamic routes. */
/* So that means, @Get('all) must come before @Get(':id'). */

@Controller('user')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly loggerService: LoggerService,
  ) { }

  @Get()
  getUsers(@Query('name') name: string) {
    this.loggerService.log(
      `UserController : getUsers :: START - getting all users with name filter : ${name}`,
    );
    const result = this.userService.findAllUsers(name);
    this.loggerService.log(
      `UserController : getUsers :: END - got all users with name filter : ${name} : `,
      result,
    );
    return result;
  }

  @Get(':id')
  getUserById(@Param('id', ParseIntPipe) id: number) {
    this.loggerService.log(
      `UserController : getUserById :: START - getting user with the id : ${id}`,
    );
    const result = this.userService.findUserById(id);
    this.loggerService.log(
      `UserController : getUserById :: END - got user with the id : ${id} : `,
      result,
    );
    return result;
  }

  @Post()
  createUser(@Body() createUserDto: CreateUserDto) {
    this.loggerService.log(
      `UserController : createUser :: START - creating a new user with the data : `,
      createUserDto,
    );
    const result = this.userService.createUser(createUserDto);
    this.loggerService.log(
      `UserController : createUser :: END - created a new user with the data : `,
      result,
    );
    return result;
  }

  @Put(':id')
  updateUser(
    @Param('id') id: string,
    @Body() updateUserDto: CreateUserDto,
  ) {
    this.loggerService.log(
      `UserController : updateUser :: START - updating the user with the id : ${id} and data : `,
      updateUserDto,
    );
    const result = this.userService.updateUser(Number(id), updateUserDto);
    this.loggerService.log(
      `UserController : updateUser :: END - updated the user with the id : ${id} and data : `,
      result,
    );
    return result;
  }

  @Delete(':id')
  @UseGuards(RoleGuard)
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    this.loggerService.log(
      `UserController : deleteUser :: START - deleting the user with the id : ${id}`,
    );
    const result = this.userService.deleteUser(id);
    this.loggerService.log(
      `UserController : deleteUser :: END - deleted the user with the id : ${id} and data : `,
      result,
    );
    return result;
  }
}
