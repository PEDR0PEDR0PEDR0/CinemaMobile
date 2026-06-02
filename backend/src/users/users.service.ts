import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateUserDto) {
  let targetProfileId = data.profileId;

  // Se o profileId não for enviado ou for vazio
  if (!targetProfileId) {
    const defaultProfile = await this.prisma.profile.findFirst({
      where: { name: 'USER' }, // Busca o perfil chamado USER
    });

    if (!defaultProfile) {
      throw new Error('Perfil padrão "USER" não encontrado no banco. Crie-o primeiro!');
    }
    
    targetProfileId = defaultProfile.id;
  }

  return this.prisma.user.create({
    data: {
      ...data,
      profileId: targetProfileId,
    },
  });
  }

  async requestPasswordReset(data: ForgotPasswordDto) {
    const user = await this.prisma.user.findUnique({ where: { email: data.email } });
    const genericMessage = 'Se o e-mail existir, você receberá um código de recuperação.';

    if (!user) {
      return { message: genericMessage };
    }

    const token = randomUUID();
    const expiresAt = new Date(Date.now() + 1000 * 60 * 15);

    await this.prisma.passwordReset.create({
      data: {
        token,
        email: data.email,
        expiresAt,
        userId: user.id,
      },
    });

    return { message: genericMessage, resetToken: token };
  }

  async resetPassword(data: ResetPasswordDto) {
    const reset = await this.prisma.passwordReset.findUnique({
      where: { token: data.token },
      include: { user: true },
    });

    if (!reset || reset.used || reset.expiresAt < new Date()) {
      throw new BadRequestException('Token de recuperação inválido ou expirado.');
    }

    if (!reset.user) {
      throw new NotFoundException('Usuário associado ao token não foi encontrado.');
    }

    await this.prisma.user.update({
      where: { id: reset.user.id },
      data: { password: data.newPassword },
    });

    await this.prisma.passwordReset.update({
      where: { token: data.token },
      data: { used: true },
    });

    return { message: 'Senha alterada com sucesso.' };
  }

  findAll() { return this.prisma.user.findMany({ include: { profile: true, address: true } }); }
  findOne(id: string) { return this.prisma.user.findUnique({ where: { id }, include: { profile: true, address: true } }); }
  update(id: string, data: UpdateUserDto) { return this.prisma.user.update({ where: { id }, data }); }
  remove(id: string) { return this.prisma.user.delete({ where: { id } }); }
}