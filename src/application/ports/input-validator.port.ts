import type { ProductInput } from '../dto/product-input.dto';

/**
 * Token de inyección del puerto de validación de entradas.
 * El composition root lo usa para registrar el adaptador sin acoplar el núcleo
 * de aplicación a la librería de validación concreta.
 */
export const INPUT_VALIDATOR_PORT = Symbol('INPUT_VALIDATOR_PORT');

/**
 * Resultado de una validación exitosa: la entrada ya normalizada y tipada
 * como ProductInput, lista para entregar a los casos de uso del catálogo.
 */
export type ValidatedProductInput = ProductInput;

/**
 * Puerto de validación de entradas del catálogo de productos.
 *
 * La capa de aplicación define el contrato y la infraestructura aporta la
 * implementación. El middleware HTTP depende únicamente de este puerto, de
 * modo que puede probarse con un doble en memoria sin levantar Express.
 *
 * Contrato de errores: una entrada inválida se notifica lanzando
 * ValidationError con el detalle por campo; un identificador inválido se
 * notifica con la misma familia de errores. El puerto nunca devuelve
 * resultados parciales ni valores nulos para señalar fallos.
 */
export interface InputValidatorPort {
  /**
   * Valida y sanitiza la forma de un producto (creación o reemplazo completo).
   * Devuelve una copia normalizada sin campos desconocidos.
   */
  validateCreate(input: unknown): ValidatedProductInput;

  /**
   * Valida un identificador de producto proveniente de parámetros de ruta.
   * Devuelve el identificador numérico normalizado.
   */
  validateProductId(id: unknown): number;
}

export type ProductInputValidatorPort = InputValidatorPort;

/**
 * Nombres de los métodos que un adaptador debe exponer para ser compatible
 * con el pipeline de validación HTTP.
 */
export const INPUT_VALIDATOR_METHODS = ['validateCreate', 'validateProductId'] as const;

export type InputValidatorMethod = (typeof INPUT_VALIDATOR_METHODS)[number];

/**
 * Verifica estructuralmente que un valor cumple el contrato del puerto.
 * Se usa en el composition root para fallar temprano si el adaptador
 * registrado no expone las operaciones requeridas.
 */
export function isInputValidatorPort(value: unknown): value is InputValidatorPort {
  if (value === null || (typeof value !== 'object' && typeof value !== 'function')) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return INPUT_VALIDATOR_METHODS.every(
    (method) => typeof candidate[method] === 'function',
  );
}

/**
 * Variante imperativa de isInputValidatorPort para puntos de composición
 * donde un contrato incumplido debe abortar el arranque con un mensaje claro.
 */
export function assertInputValidatorPort(value: unknown): InputValidatorPort {
  if (!isInputValidatorPort(value)) {
    throw new TypeError(
      'El adaptador de validación no cumple el contrato InputValidatorPort: ' +
        'debe exponer validateCreate y validateProductId.',
    );
  }
  return value;
}