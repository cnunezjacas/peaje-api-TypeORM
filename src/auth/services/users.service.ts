import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike, FindOptionsWhere } from 'typeorm';
import { User } from '../entities/user.entity';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findOne(username: string): Promise<User | undefined> {
    const user = await this.usersRepository.findOne({
      where: { username, visible: true },
    });
    return user || undefined;
  }

  async findOneWithPassword(username: string): Promise<User | undefined> {
    const user = await this.usersRepository.findOne({
      where: { username, visible: true },
      select: ['id', 'username', 'password', 'name'],
    });
    return user || undefined;
  }

  async findOneById(id: string): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id, visible: true },
    });
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async findAll(
    page: number = 1,
    limit: number = 10,
    search?: string,
  ): Promise<{
    data: Omit<User, 'password'>[];
    total: number;
    page: number;
    limit: number;
  }> {
    const skip = (page - 1) * limit;

    let where: FindOptionsWhere<User>[] | FindOptionsWhere<User> = {
      visible: true,
    };
    if (search) {
      where = [
        { username: ILike(`%${search}%`), visible: true },
        { name: ILike(`%${search}%`), visible: true },
      ];
    }

    const [result, total] = await this.usersRepository.findAndCount({
      where,
      take: limit,
      skip: skip,
      order: { username: 'ASC' },
    });

    // Remove passwords from response
    const data = result.map((user) => {
      const { password, ...rest } = user;
      void password; // explicitly mark as unused to avoid compiler/lint errors
      return rest as Omit<User, 'password'>;
    });

    return {
      data,
      total,
      page,
      limit,
    };
  }

  async create(userData: CreateUserDto): Promise<Omit<User, 'password'>> {
    if (!userData.username || !userData.password) {
      throw new ConflictException('Username and password are required');
    }

    const existingUser = await this.findOne(userData.username);
    if (existingUser) {
      throw new ConflictException('Username already exists');
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const user = this.usersRepository.create({
      username: userData.username,
      name: userData.name,
      data: userData.data,
      password: hashedPassword,
    });
    const savedUser = await this.usersRepository.save(user);

    const { password, ...result } = savedUser;
    void password; // explicitly mark as unused
    return result as Omit<User, 'password'>;
  }

  async update(
    id: string,
    updateData: UpdateUserDto,
  ): Promise<Omit<User, 'password'>> {
    const user = await this.findOneById(id);

    // If updateData contains a password, hash it
    let hashedPassword: string | undefined = undefined;
    if (updateData.password) {
      hashedPassword = await bcrypt.hash(updateData.password, 10);
      updateData.password = hashedPassword;
    }

    Object.assign(user, updateData);
    const updatedUser = await this.usersRepository.save(user);
    const { password, ...result } = updatedUser;
    void password; // explicitly mark as unused
    return result as Omit<User, 'password'>;
  }

  async remove(id: string): Promise<void> {
    const user = await this.findOneById(id);
    user.visible = false;
    await this.usersRepository.save(user);
  }

  async updateRefreshToken(id: string, refreshToken: string) {
    const hashedToken = await bcrypt.hash(refreshToken, 10);
    await this.usersRepository.update(id, {
      hashedRefreshToken: hashedToken,
    });
  }

  async removeRefreshToken(id: string) {
    return this.usersRepository.update(id, {
      hashedRefreshToken: '',
    });
  }

  async getUserIfRefreshTokenMatches(refreshToken: string, id: string) {
    const user = await this.findOneById(id);

    if (!user || !user.hashedRefreshToken) {
      return null;
    }

    const isRefreshTokenMatching = await bcrypt.compare(
      refreshToken,
      user.hashedRefreshToken,
    );

    if (isRefreshTokenMatching) {
      return user;
    }

    return null;
  }

  async changePassword(
    id: string,
    oldPassword: string,
    newPassword: string,
  ): Promise<void> {
    const user = await this.usersRepository.findOne({
      where: { id, visible: true },
      select: ['id', 'password'],
    });

    if (!user) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      throw new ConflictException('Contraseña actual incorrecta');
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await this.usersRepository.save(user);
  }
}
