import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OAuthClient } from '../entities/oauth-client.entity';
import { CreateOAuthClientDto } from '../dto/create-oauth-client.dto';
import * as crypto from 'crypto';

export interface OAuthClientPublic {
  id: string;
  clientId: string;
  clientSecret: string; // returned only on creation
  name: string;
  redirectUris: string[];
  grants: string[];
  scopes: string[];
}

@Injectable()
export class OAuthService {
  constructor(
    @InjectRepository(OAuthClient)
    private readonly clientsRepo: Repository<OAuthClient>,
  ) {}

  async createClient(dto: CreateOAuthClientDto): Promise<OAuthClientPublic> {
    const clientId = crypto.randomBytes(16).toString('hex');
    const clientSecret = crypto.randomBytes(32).toString('hex');

    const client = this.clientsRepo.create({
      clientId,
      clientSecret,
      name: dto.name,
      redirectUris: dto.redirectUris,
      grants: dto.grants,
      scopes: dto.scopes ?? [],
    });

    await this.clientsRepo.save(client);

    return {
      id: client.id,
      clientId: client.clientId,
      clientSecret, // raw secret, returned only once
      name: client.name,
      redirectUris: client.redirectUris,
      grants: client.grants,
      scopes: client.scopes,
    };
  }

  async listClients(): Promise<Omit<OAuthClientPublic, 'clientSecret'>[]> {
    const clients = await this.clientsRepo.find();
    return clients.map(
      ({ id, clientId, name, redirectUris, grants, scopes }) => ({
        id,
        clientId,
        name,
        redirectUris,
        grants,
        scopes,
      }),
    );
  }
}
