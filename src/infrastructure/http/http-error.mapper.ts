// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ValidationError } from '../../domain/errors/validation-error';

export interface HttpErrorBody {
  error: {
    code: string;
    message: string;
    fields?: Record<string, string>;
  };
}

export interface HttpErrorMapping {
  status: number;
  body: HttpErrorBody;
}

const VALIDATION_ERROR_CODE = 'VALIDATION_ERROR';
const MALFORMED_JSON_CODE = 'MALFORMED_JSON';
const INTERNAL_ERROR_CODE = 'INTERNAL_ERROR';

function isMalformedJsonError(error: unknown): boolean {
  if (!(error instanceof SyntaxError)) {
    return false;
  }

  const parserError = error as SyntaxError & {
    status?: unknown;
    statusCode?: unknown;
    type?: unknown;
  };

  return (
    parserError.status === 400 ||
    parserError.statusCode === 400 ||
    parserError.type === 'entity.parse.failed'
  );
}

export class HttpErrorMapper {
  map(error: unknown): HttpErrorMapping {
    throw new Error('TODO(reto): map');
  }

  private mapValidationError(error: ValidationError): HttpErrorMapping {
    throw new Error('TODO(reto): mapValidationError');
  }
}

export default HttpErrorMapper;