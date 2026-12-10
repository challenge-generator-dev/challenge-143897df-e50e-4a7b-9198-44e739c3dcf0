import {
  HttpErrorMapper,
  type HttpErrorMapping,
} from './http-error.mapper';
import {
  type ErrorMapperPort,
  type HttpErrorResponse,
} from '../../application/ports/error-mapper.port';

/**
 * Adaptador que conecta el mapper HTTP concreto con el puerto de aplicación.
 *
 * La traducción real de ValidationError, SyntaxError y errores desconocidos
 * vive en HttpErrorMapper; este adaptador solo enlaza esa pieza con el puerto
 * y reduce el resultado a la forma { status, body } que el núcleo exige,
 * manteniendo al núcleo desacoplado de la infraestructura.
 */
export class HttpErrorMapperAdapter implements ErrorMapperPort {
  private readonly mapper: HttpErrorMapper;

  readonly map: ErrorMapperPort['map'];

  constructor(mapper?: HttpErrorMapper) {
    this.mapper = mapper ?? new HttpErrorMapper();

    // Cableado hacia la pieza dueña: solo se adapta la forma del resultado.
    this.map = (error: unknown): HttpErrorResponse => {
      const mapping: HttpErrorMapping = this.mapper.map(error);

      return {
        status: mapping.status,
        body: mapping.body,
      };
    };
  }
}

/**
 * Fábrica de composición para inyectar un mapper concreto en pruebas o para
 * usar la implementación por defecto del adaptador.
 */
export function createErrorMapperAdapter(
  mapper?: HttpErrorMapper,
): ErrorMapperPort {
  return new HttpErrorMapperAdapter(mapper);
}

export default HttpErrorMapperAdapter;