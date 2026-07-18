import { RedisCacheService } from '../../infrastructure/cache/RedisCacheService';
import { GestaoApiClient } from '../../infrastructure/http/GestaoApiClient';

export class ConsultarPlanoAtivoUseCase {

  constructor(
    private cacheService: RedisCacheService,
    private gestaoApiClient: GestaoApiClient
  ) {}

  async execute(codAss: string): Promise<boolean> {

    const cacheKey = `assinatura:${codAss}`;

    const cache = await this.cacheService.get(cacheKey);

    if (cache !== null) {

      console.log('✅ CACHE HIT');

      return cache === 'true';
    }

    console.log('❌ CACHE MISS');

    const ativo =
      await this.gestaoApiClient.verificarAssinaturaAtiva(
        codAss
      );

    await this.cacheService.set(
      cacheKey,
      ativo.toString(),
      300
    );

    return ativo;
  }
}