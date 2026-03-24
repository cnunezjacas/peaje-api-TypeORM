import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../entities/user.entity';
import { Repository } from 'typeorm';
import { NotFoundException, ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

jest.mock('bcrypt');

describe('UsersService', () => {
  let service: UsersService;

  const mockUser = {
    id: '1',
    username: 'testuser',
    password: 'hashedPassword',
    visible: true,
  } as User;

  const mockRepository = {
    findOne: jest.fn(),
    update: jest.fn(),
    save: jest.fn(),
    create: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('changePassword', () => {
    it('should change password successfully', async () => {
      mockRepository.findOne.mockResolvedValue(mockUser);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);
      (bcrypt.hash as jest.Mock).mockResolvedValue('newHashedPassword');
      mockRepository.update.mockResolvedValue(undefined);

      await expect(
        service.changePassword('1', 'oldPassword', 'newPassword'),
      ).resolves.not.toThrow();

      expect(mockRepository.findOne).toHaveBeenCalledWith({
        where: { id: '1', visible: true },
        select: ['id', 'password'],
      });
      expect(bcrypt.compare).toHaveBeenCalledWith(
        'oldPassword',
        'hashedPassword',
      );
      expect(mockRepository.update).toHaveBeenCalledWith('1', {
        password: 'newHashedPassword',
      });
    });

    it('should throw NotFoundException if user not found', async () => {
      mockRepository.findOne.mockResolvedValue(null);

      await expect(
        service.changePassword('nonexistent', 'oldPassword', 'newPassword'),
      ).rejects.toThrow(NotFoundException);
    });

    it('should throw ConflictException if old password does not match', async () => {
      mockRepository.findOne.mockResolvedValue(mockUser);
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);

      await expect(
        service.changePassword('1', 'wrongOldPassword', 'newPassword'),
      ).rejects.toThrow(ConflictException);
    });
  });
});
