# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/infrastructure/http/product.router.ts` — La pieza p1 (diseño de contrato REST y enrutamiento Express, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/in-memory-product.repository.ts` — La pieza p2 (adaptador de persistencia detrás de un puerto, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/validation/product.validator.ts` — La pieza p3 (validación y sanitización de entrada en el núcleo, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/product-validation.middleware.ts` — La pieza p4 (adaptación de validación al pipeline HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/http-error.mapper.ts` — La pieza p5 (mapeo de errores de dominio a respuestas HTTP, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/error-handler.middleware.ts` — La pieza p6 (middleware centralizado de errores Express, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/async-handler.ts` — absorbida: fuga de la pieza p4

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Referencias colgando en el codigo que si esta

Cada una rompe la compilacion:

- `src/acceptance/f1.test.ts` — `Response.setHeader`: Se invoca `setHeader` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- `src/acceptance/f1.test.ts` — `Response.status`: Se invoca `status` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l2
- Tipo: practical
- Título: Exposición de Catálogo de Productos
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Definición de Endpoints — objetivo: Definir los endpoints necesarios para exponer el catálogo de productos. — entregable (NO resolver): Router de Express con los endpoints del catálogo y pruebas de aceptación que ejercitan su contrato, en lugar de un documento de endpoints.
- Fase 2: Implementación de Validaciones — objetivo: Implementar las validaciones necesarias para los endpoints de productos. — entregable (NO resolver): Código que implementa las validaciones y maneja los errores.
- Fase 3: Manejo Centralizado de Errores — objetivo: Implementar un manejo centralizado de errores para los endpoints de productos. — entregable (NO resolver): Código que implementa el manejo centralizado de errores.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@types/supertest": "7.2.1",
    "express": "4.22.3",
    "supertest": "7.3.2",
    "tsx": "4.23.15"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/errors/validation-error.ts ===
export type ValidationFields = Record<string, string>;

export interface ValidationErrorPayload {
  code: string;
  message: string;
  fields: ValidationFields;
}

/**
 * Error base para las reglas de validación del catálogo.
 * Los adaptadores HTTP pueden traducirlo sin conocer cada regla concreta.
 */
export class ValidationError extends Error {
  readonly code: string;
  readonly fields: ValidationFields;
  readonly statusCode = 400;
  readonly status = 400;

  constructor(message: string, fields?: ValidationFields, code?: string);
  constructor(code: string, message: string, fields?: ValidationFields);
  constructor(
    messageOrCode: string,
    fieldsOrMessage: ValidationFields | string = {},
    codeOrFields: string | ValidationFields = 'VALIDATION_ERROR',
  ) {
    super(typeof fieldsOrMessage === 'string' ? fieldsOrMessage : messageOrCode);

    if (typeof fieldsOrMessage === 'string') {
      this.code = messageOrCode;
      this.fields = typeof codeOrFields === 'object' ? { ...codeOrFields } : {};
    } else {
      this.code = typeof codeOrFields === 'string' ? codeOrFields : 'VALIDATION_ERROR';
      this.fields = { ...fieldsOrMessage };
    }

    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  hasFieldErrors(): boolean {
    return Object.keys(this.fields).length > 0;
  }

  toJSON(): ValidationErrorPayload {
    return {
      code: this.code,
      message: this.message,
      fields: { ...this.fields },
    };
  }
}

// === ARCHIVO: src/domain/errors/product-input-exceptions.ts ===
import { ValidationError } from './validation-error';

export class InvalidProductNameError extends ValidationError {
  constructor(
    message = 'El nombre del producto no es válido.',
    fieldMessage: string = message,
  ) {
    super(message, { name: fieldMessage }, 'INVALID_PRODUCT_NAME');
  }
}

export class InvalidProductPriceError extends ValidationError {
  constructor(
    message = 'El precio del producto no es válido.',
    fieldMessage: string = message,
  ) {
    super(message, { price: fieldMessage }, 'INVALID_PRODUCT_PRICE');
  }
}

export class InvalidProductDescriptionError extends ValidationError {
  constructor(
    message = 'La descripción del producto no es válida.',
    fieldMessage: string = message,
  ) {
    super(message, { description: fieldMessage }, 'INVALID_PRODUCT_DESCRIPTION');
  }
}

export class InvalidProductInputError extends ValidationError {
  constructor(
    fields: Record<string, string>,
    message = 'Los datos del producto no son válidos.',
  ) {
    super(message, fields, 'INVALID_PRODUCT_INPUT');
  }
}

export class DuplicateProductNameError extends ValidationError {
  readonly productName?: string;

  constructor(productName?: string) {
    const message = productName
      ? `Ya existe un producto con el nombre "${productName}".`
      : 'Ya existe un producto con el mismo nombre.';

    super(message, { name: message }, 'DUPLICATE_PRODUCT_NAME');
    this.productName = productName;
  }
}

export class ProductNotFoundError extends Error {
  readonly code = 'PRODUCT_NOT_FOUND';
  readonly statusCode = 404;
  readonly status = 404;
  readonly productId: string;

  constructor(productId: string) {
    super(`No existe un producto con el identificador "${productId}".`);
    this.name = new.target.name;
    this.productId = productId;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  toJSON(): { code: string; message: string; productId: string } {
    return {
      code: this.code,
      message: this.message,
      productId: this.productId,
    };
  }
}

export {
  InvalidProductNameError as InvalidProductNameException,
  InvalidProductPriceError as InvalidProductPriceException,
  InvalidProductDescriptionError as InvalidProductDescriptionException,
  InvalidProductInputError as InvalidProductInputException,
  DuplicateProductNameError as DuplicateProductNameException,
  ProductNotFoundError as ProductNotFoundException,
};

// === ARCHIVO: src/domain/product.ts ===
import { randomUUID } from 'node:crypto';

import {
  InvalidProductDescriptionError,
  InvalidProductNameError,
  InvalidProductPriceError,
} from './errors/product-input-exceptions';

export const PRODUCT_NAME_MAX_LENGTH = 120;
export const PRODUCT_DESCRIPTION_MAX_LENGTH = 1000;

export interface ProductAttributes {
  id?: string;
  name: string;
  price: number;
  description: string;
}

export interface ProductSnapshot {
  id: string;
  name: string;
  price: number;
  description: string;
}

export function normalizeProductName(value: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new InvalidProductNameError(
      'El nombre del producto es obligatorio.',
      'El nombre es obligatorio.',
    );
  }

  const normalized = value.trim().replace(/\s+/g, ' ');

  if (normalized.length > PRODUCT_NAME_MAX_LENGTH) {
    throw new InvalidProductNameError(
      `El nombre no puede superar los ${PRODUCT_NAME_MAX_LENGTH} caracteres.`,
      `El máximo permitido es ${PRODUCT_NAME_MAX_LENGTH} caracteres.`,
    );
  }

  return normalized;
}

export function productNameComparisonKey(value: string): string {
  return normalizeProductName(value).toLocaleLowerCase('es-ES');
}

export function normalizeProductPrice(value: number): number {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    throw new InvalidProductPriceError(
      'El precio del producto es obligatorio y debe ser numérico.',
      'Indica un precio numérico.',
    );
  }

  if (!Number.isFinite(value)) {
    throw new InvalidProductPriceError(
      'El precio debe ser un número finito.',
      'No se admiten valores infinitos.',
    );
  }

  if (value < 0) {
    throw new InvalidProductPriceError(
      'El precio no puede ser negativo.',
      'El precio debe ser mayor o igual que cero.',
    );
  }

  const cents = value * 100;
  if (!Number.isFinite(cents) || Math.abs(cents - Math.round(cents)) > 1e-8) {
    throw new InvalidProductPriceError(
      'El precio no puede tener más de dos decimales.',
      'Usa como máximo dos decimales.',
    );
  }

  return Math.round(cents) / 100;
}

export function normalizeProductDescription(value: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new InvalidProductDescriptionError(
      'La descripción del producto es obligatoria.',
      'La descripción es obligatoria.',
    );
  }

  const normalized = value.trim();

  if (normalized.length > PRODUCT_DESCRIPTION_MAX_LENGTH) {
    throw new InvalidProductDescriptionError(
      `La descripción no puede superar los ${PRODUCT_DESCRIPTION_MAX_LENGTH} caracteres.`,
      `El máximo permitido es ${PRODUCT_DESCRIPTION_MAX_LENGTH} caracteres.`,
    );
  }

  return normalized;
}

export class Product {
  private constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly price: number,
    public readonly description: string,
  ) {}

  static create(attributes: ProductAttributes): Product {
    const id = attributes.id?.trim() || randomUUID();

    return new Product(
      id,
      normalizeProductName(attributes.name),
      normalizeProductPrice(attributes.price),
      normalizeProductDescription(attributes.description),
    );
  }

  static restore(snapshot: ProductSnapshot): Product {
    if (!snapshot || typeof snapshot.id !== 'string' || snapshot.id.trim().length === 0) {
      throw new TypeError('No se puede reconstruir un producto sin identificador.');
    }

    return new Product(
      snapshot.id,
      normalizeProductName(snapshot.name),
      normalizeProductPrice(snapshot.price),
      normalizeProductDescription(snapshot.description),
    );
  }

  replaceDetails(attributes: ProductAttributes): Product {
    return Product.create({
      ...attributes,
      id: this.id,
    });
  }

  hasSameNameAs(otherName: string): boolean {
    return productNameComparisonKey(this.name) === productNameComparisonKey(otherName);
  }

  toPrimitives(): ProductSnapshot {
    return {
      id: this.id,
      name: this.name,
      price: this.price,
      description: this.description,
    };
  }

  toJSON(): ProductSnapshot {
    return this.toPrimitives();
  }
}

export { ProductNotFoundError } from './errors/product-input-exceptions';

// === ARCHIVO: src/application/dto/product-input.dto.ts ===
export const PRODUCT_INPUT_FIELDS = ['name', 'price', 'description'] as const;

export type ProductInputField = (typeof PRODUCT_INPUT_FIELDS)[number];

/**
 * Contrato de entrada para crear o reemplazar un producto.
 * La validación concreta se realiza en la capa de aplicación antes de construir la entidad.
 */
export interface ProductInput {
  readonly name: string;
  readonly price: number;
  readonly description: string;
}

export type CreateProductInput = ProductInput;
export type ReplaceProductInput = ProductInput;

export interface ProductInputCandidate {
  readonly name?: unknown;
  readonly price?: unknown;
  readonly description?: unknown;
}

export function isProductInputField(value: string): value is ProductInputField {
  return (PRODUCT_INPUT_FIELDS as readonly string[]).includes(value);
}

export function hasAllProductInputFields(
  candidate: ProductInputCandidate,
): candidate is ProductInput {
  return PRODUCT_INPUT_FIELDS.every((field) => candidate[field] !== undefined);
}

// === ARCHIVO: src/application/ports/product-repository.port.ts ===
import type { Product } from '../../domain/product';

export const PRODUCT_REPOSITORY_PORT = Symbol('PRODUCT_REPOSITORY_PORT');

/**
 * Puerto de persistencia del catálogo.
 * La implementación debe entregar copias defensivas para que un consumidor no
 * pueda modificar el estado almacenado sin pasar por el repositorio.
 */
export interface ProductRepositoryPort {
  findAll(): Promise<Product[]>;

  findById(id: string): Promise<Product | null>;

  findByName(name: string): Promise<Product | null>;

  create(product: Product): Promise<Product>;

  update(product: Product): Promise<Product | null>;

  deleteById(id: string): Promise<boolean>;
}

export type ProductRepository = ProductRepositoryPort;

// === ARCHIVO: src/application/ports/product-service.port.ts ===
import type { ProductInput } from '../dto/product-input.dto';
import type { Product } from '../../domain/product';

export const PRODUCT_SERVICE_PORT = Symbol('PRODUCT_SERVICE_PORT');

/**
 * Casos de uso expuestos por el catálogo.
 * Las operaciones que reciben identificadores lanzan ProductNotFoundError cuando
 * el producto no existe; las entradas inválidas se notifican con ValidationError.
 */
export interface ProductServicePort {
  listProducts(): Promise<Product[]>;

  getProductById(id: string): Promise<Product>;

  createProduct(input: ProductInput): Promise<Product>;

  updateProduct(id: string, input: ProductInput): Promise<Product>;

  deleteProduct(id: string): Promise<void>;
}

export type ProductService = ProductServicePort;
export type CatalogProductServicePort = ProductServicePort;

// === ARCHIVO: src/infrastructure/http/product.router.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Router, type Request, type Response } from 'express';
import type { ProductService } from '../../application/ports/product-service.port';
import { asyncHandler } from './async-handler';

export interface ProductRouterDependencies {
  productService: ProductService;
}

function sendProductNotFound(res: Response, productId: string): void {
  throw new Error('TODO(reto): sendProductNotFound');
}

export function createProductRouter({
  productService,
}: ProductRouterDependencies): Router {
  const router = Router();

  router.get(
    '/products',
    asyncHandler(async (_req: Request, res: Response): Promise<void> => {
      throw new Error('TODO(reto): get');
    }),
  );

  router.get(
    '/products/:id',
    asyncHandler(async (req: Request, res: Response): Promise<void> => {
      throw new Error('TODO(reto): get');
    }),
  );

  router.post(
    '/products',
    asyncHandler(async (req: Request, res: Response): Promise<void> => {
      throw new Error('TODO(reto): post');
    }),
  );

  return router;
}

// === ARCHIVO: src/infrastructure/persistence/in-memory-product.repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { ProductInput } from '../../application/dto/product-input.dto';
import type { ProductRepository } from '../../application/ports/product-repository.port';
import { Product } from '../../domain/product';

export interface ProductSeedAttributes {
  id?: string | number;
  name: string;
  price: number;
  description: string;
}

export type ProductSeed = Product | ProductSeedAttributes;

export class InMemoryProductRepository implements ProductRepository {
  private readonly products = new Map<string, Product>();
  private nextNumericId = 1;

  constructor(
    seedOrFirst: readonly ProductSeed[] | ProductSeed = [],
    ...rest: ProductSeed[]
  ) {
    const seeds: readonly ProductSeed[] = Array.isArray(seedOrFirst)
      ? (seedOrFirst as readonly ProductSeed[])
      : [seedOrFirst as ProductSeed, ...rest];

    for (const seed of seeds) {
      this.store(this.normalizeSeed(seed));
    }
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async findById(id: string | number): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async findByName(name: string): Promise<Product | null> {
    throw new Error('TODO(reto): findByName');
  }

  async create(product: Product): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async save(input: ProductInput): Promise<Product> {
    throw new Error('TODO(reto): save');
  }

  async update(product: Product): Promise<Product | null> {
    throw new Error('TODO(reto): update');
  }

  async deleteById(id: string): Promise<boolean> {
    throw new Error('TODO(reto): deleteById');
  }

  private normalizeSeed(seed: ProductSeed): Product {
    throw new Error('TODO(reto): normalizeSeed');
  }

  private store(product: Product): void {
    throw new Error('TODO(reto): store');
  }

  private copy(product: Product): Product {
    throw new Error('TODO(reto): copy');
  }

  private generateId(): string {
    throw new Error('TODO(reto): generateId');
  }

  private trackNumericId(id: string): void {
    throw new Error('TODO(reto): trackNumericId');
  }
}

// === ARCHIVO: src/application/validation/product.validator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { ProductInput } from '../dto/product-input.dto';
import { ValidationError } from '../../domain/errors/validation-error';

export class ProductValidator {
  validateCreate(input: unknown): ProductInput {
    throw new Error('TODO(reto): validateCreate');
  }

  validateProductId(id: unknown): number {
    throw new Error('TODO(reto): validateProductId');
  }

  private readName(
    value: unknown,
    fields: Record<string, string>,
  ): string | undefined {
    throw new Error('TODO(reto): readName');
  }

  private readPrice(
    value: unknown,
    fields: Record<string, string>,
  ): number | undefined {
    throw new Error('TODO(reto): readPrice');
  }

  private readDescription(
    value: unknown,
    fields: Record<string, string>,
  ): string | undefined {
    throw new Error('TODO(reto): readDescription');
  }
}

// === ARCHIVO: src/infrastructure/http/product-validation.middleware.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { InputValidatorPort } from '../../application/ports/input-validator.port';

export type ProductValidationSource = 'body' | 'params';

export interface ProductValidationMiddlewareOptions {
  validator: InputValidatorPort;
  source: ProductValidationSource;
}

type ValidatorMethod = (input: unknown) => unknown;

interface SelectedValidator {
  method: ValidatorMethod;
  expectsIdentifier: boolean;
}

type RequestWithValidatedInput = Request & {
  validated?: unknown;
  validatedInput?: unknown;
  validatedBody?: unknown;
  validatedParams?: unknown;
  validatedId?: unknown;
  sanitizedInput?: unknown;
};

function findMethod(
  validator: InputValidatorPort,
  names: readonly string[],
): ValidatorMethod | undefined {
  const candidate = validator as unknown as Record<string, unknown>;

  for (const name of names) {
    const method = candidate[name];
    if (typeof method === 'function') {
      return method as ValidatorMethod;
    }
  }

  return undefined;
}

function selectValidator(
  validator: InputValidatorPort,
  source: ProductValidationSource,
): SelectedValidator {
  if (typeof validator === 'function') {
    return {
      method: validator as unknown as ValidatorMethod,
      expectsIdentifier: false,
    };
  }

  const genericMethod = findMethod(validator, ['validate', 'validateInput']);
  if (genericMethod) {
    return { method: genericMethod, expectsIdentifier: false };
  }

  if (source === 'body') {
    const bodyMethod = findMethod(validator, [
      'validateProductInput',
      'validateCreate',
    ]);

    if (bodyMethod) {
      return { method: bodyMethod, expectsIdentifier: false };
    }
  } else {
    const identifierMethod = findMethod(validator, [
      'validateProductId',
      'validateId',
    ]);

    if (identifierMethod) {
      return { method: identifierMethod, expectsIdentifier: true };
    }
  }

  throw new TypeError('El validador de entrada no expone una operación compatible.');
}

function extractIdentifier(payload: unknown): unknown {
  if (payload !== null && typeof payload === 'object' && 'id' in payload) {
    return (payload as { id: unknown }).id;
  }

  return payload;
}

function isThenable(value: unknown): value is PromiseLike<unknown> {
  return (
    value !== null &&
    (typeof value === 'object' || typeof value === 'function') &&
    typeof (value as { then?: unknown }).then === 'function'
  );
}

function attachValidatedInput(
  request: Request,
  response: Response,
  source: ProductValidationSource,
  value: unknown,
): void {
  const validatedRequest = request as RequestWithValidatedInput;

  validatedRequest.validated = value;
  validatedRequest.validatedInput = value;
  validatedRequest.sanitizedInput = value;

  if (source === 'body') {
    validatedRequest.validatedBody = value;
    validatedRequest.body = value;
  } else {
    validatedRequest.validatedParams = value;

    if (typeof value === 'number') {
      validatedRequest.validatedId = value;
    } else if (value !== null && typeof value === 'object') {
      validatedRequest.params = value as Request['params'];
    }
  }

  if (response.locals) {
    const locals = response.locals as Record<string, unknown>;
    locals.validated = value;
    locals.validatedInput = value;
    locals[source === 'body' ? 'validatedBody' : 'validatedParams'] = value;
  }
}

export function productValidationMiddleware(
  options: ProductValidationMiddlewareOptions,
): RequestHandler {
  throw new Error('TODO(reto): productValidationMiddleware');
}

export const createProductValidationMiddleware = productValidationMiddleware;

export default productValidationMiddleware;

// === ARCHIVO: src/infrastructure/http/http-error.mapper.ts ===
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

// === ARCHIVO: src/acceptance/f1.test.ts ===
import express, {
  type Express,
  type NextFunction,
  type Request,
  type Response,
} from 'express';
import request from 'supertest';
import type { ProductService } from '../application/ports/product-service.port';
import { Product } from '../domain/product';
import { createProductRouter } from '../infrastructure/http/product.router';
import { InMemoryProductRepository } from '../infrastructure/persistence/in-memory-product.repository';

function createProductServiceDouble(
  overrides: Partial<ProductService> = {},
): ProductService {
  const unsupported = async (): Promise<never> => {
    throw new Error('Operación no configurada en el doble de ProductService.');
  };

  return {
    listProducts: unsupported,
    getProductById: unsupported,
    createProduct: unsupported,
    updateProduct: unsupported,
    deleteProduct: unsupported,
    ...overrides,
  };
}

function buildApp(productService: ProductService): Express {
  const app = express();
  app.use(express.json());
  app.use(createProductRouter({ productService }));
  app.use(
    (
      error: unknown,
      _req: Request,
      res: Response,
      _next: NextFunction,
    ): void => {
      const message =
        error instanceof Error ? error.message : 'Error desconocido';
      res.setHeader('X-Error-Handled', 'true');
      res.status(500).json({
        error: {
          code: 'TEST_ERROR',
          message,
        },
      });
    },
  );
  return app;
}

function createSeedProducts(): Product[] {
  return [
    Product.restore({
      id: '1',
      name: 'Teclado',
      price: 120.5,
      description: 'Teclado mecánico',
    }),
    Product.restore({
      id: '2',
      name: 'Monitor',
      price: 950,
      description: 'Monitor de 27 pulgadas',
    }),
    Product.restore({
      id: '3',
      name: 'Mouse',
      price: 45.25,
      description: 'Mouse inalámbrico',
    }),
  ];
}

describe('Product router', () => {
  it('List products returns the catalog', async () => {
    const products = createSeedProducts().slice(0, 2);
    const productService = createProductServiceDouble({
      listProducts: jest.fn(async () => products),
    });

    const response = await request(buildApp(productService)).get('/products');

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(2);
    expect(
      response.body.data.map((product: { id: string }) => product.id),
    ).toEqual(['1', '2']);
  });

  it('Get product by id returns the product', async () => {
    const product = Product.restore({
      id: '7',
      name: 'Audífonos',
      price: 80,
      description: 'Audífonos con cancelación de ruido',
    });
    const getProductById = jest.fn(async (id: string) => {
      expect(id).toBe('7');
      return product;
    });
    const productService = createProductServiceDouble({ getProductById });

    const response = await request(buildApp(productService)).get(
      '/products/7',
    );

    expect(response.status).toBe(200);
    expect(response.body.data).toMatchObject({
      id: '7',
      name: 'Audífonos',
      price: 80,
    });
    expect(getProductById).toHaveBeenCalledWith('7');
  });

  it('Get unknown product returns 404', async () => {
    const productService = createProductServiceDouble({
      getProductById: jest.fn(async () => null as unknown as Product),
    });

    const response = await request(buildApp(productService)).get(
      '/products/999',
    );

    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe('PRODUCT_NOT_FOUND');
    expect(response.headers['x-error-handled']).toBeUndefined();
  });

  it('Create product returns 201', async () => {
    const input = {
      name: 'Mouse inalámbrico',
      price: 25.5,
      description: 'Mouse Bluetooth',
    };
    const created = Product.restore({ id: '7', ...input });
    const createProduct = jest.fn(async () => created);
    const productService = createProductServiceDouble({ createProduct });

    const response = await request(buildApp(productService))
      .post('/products')
      .send(input);

    expect(response.status).toBe(201);
    expect(response.body.data).toMatchObject({
      id: '7',
      name: input.name,
      price: input.price,
    });
    expect(createProduct).toHaveBeenCalledWith(input);
  });

  it('Service failure is forwarded to the error handler', async () => {
    const productService = createProductServiceDouble({
      listProducts: jest.fn(async () => {
        throw new Error('fallo del servicio');
      }),
    });

    const response = await request(buildApp(productService)).get('/products');

    expect(response.status).toBe(500);
    expect(response.headers['x-error-handled']).toBe('true');
    expect(response.body.error.message).toBe('fallo del servicio');
  });
});

describe('InMemoryProductRepository', () => {
  it('Find all returns the seeded catalog', async () => {
    const repository = new InMemoryProductRepository(createSeedProducts());

    const products = await repository.findAll();

    expect(products).toHaveLength(3);
    expect(products.map((product) => product.id)).toEqual(['1', '2', '3']);
  });

  it('Find by id returns the matching product', async () => {
    const repository = new InMemoryProductRepository(createSeedProducts());

    const product = await repository.findById('2');

    expect(product).not.toBeNull();
    expect(product?.toPrimitives()).toMatchObject({
      id: '2',
      name: 'Monitor',
    });
  });

  it('Find by id returns null for an unknown id', async () => {
    const repository = new InMemoryProductRepository(createSeedProducts());

    await expect(repository.findById(999)).resolves.toBeNull();
  });

  it('Save assigns an id and persists the product', async () => {
    const repository = new InMemoryProductRepository(createSeedProducts());
    const input = {
      name: 'Webcam',
      price: 60,
      description: 'Webcam Full HD',
    };

    const saved = await repository.save(input);
    const found = await repository.findById(saved.id);

    expect(saved.id).toMatch(/^\d+$/);
    expect(found).not.toBeNull();
    expect(found?.toPrimitives()).toEqual(saved.toPrimitives());
  });
});

// === ARCHIVO: src/acceptance/f2.test.ts ===
import type { NextFunction, Request, Response } from 'express';
import type { InputValidatorPort } from '../application/ports/input-validator.port';
import { ProductValidator } from '../application/validation/product.validator';
import { ValidationError } from '../domain/errors/validation-error';
import { productValidationMiddleware } from '../infrastructure/http/product-validation.middleware';

function captureValidationError(action: () => unknown): ValidationError {
  try {
    action();
  } catch (error) {
    expect(error).toBeInstanceOf(ValidationError);
    return error as ValidationError;
  }

  throw new Error('Se esperaba un ValidationError.');
}

function createResponseDouble(): Response & {
  status: jest.Mock;
  json: jest.Mock;
} {
  const response = {
    locals: {},
    status: jest.fn(),
    json: jest.fn(),
  };

  response.status.mockReturnValue(response);
  response.json.mockReturnValue(response);

  return response as unknown as Response & {
    status: jest.Mock;
    json: jest.Mock;
  };
}

describe('ProductValidator', () => {
  it('Valid create input is accepted and sanitized', () => {
    const validator = new ProductValidator();

    const result = validator.validateCreate({
      name: '  Teclado mecánico  ',
      price: 10.5,
      description: '  Teclado con switches azules  ',
      extra: 'debe descartarse',
    });

    expect(result.name).toBe('Teclado mecánico');
    expect(result.price).toBe(10.5);
    expect(result).not.toHaveProperty('extra');
  });

  it('Missing name is rejected', () => {
    const validator = new ProductValidator();

    const error = captureValidationError(() =>
      validator.validateCreate({ price: 10, description: 'Sin nombre' }),
    );

    expect(error.fields).toHaveProperty('name');
  });

  it('Non-positive or non-numeric price is rejected', () => {
    const validator = new ProductValidator();
    const invalidPrices: unknown[] = [-5, 'abc'];

    for (const price of invalidPrices) {
      const error = captureValidationError(() =>
        validator.validateCreate({ name: 'Producto', price }),
      );

      expect(error.fields).toHaveProperty('price');
    }
  });

  it('Price with more than two decimals is rejected', () => {
    const validator = new ProductValidator();

    const error = captureValidationError(() =>
      validator.validateCreate({ name: 'Producto', price: 10.999 }),
    );

    expect(error.fields).toHaveProperty('price');
  });

  it('Invalid product id is rejected', () => {
    const validator = new ProductValidator();

    const error = captureValidationError(() =>
      validator.validateProductId('abc'),
    );

    expect(error.fields).toHaveProperty('id');
  });
});

describe('productValidationMiddleware', () => {
  it('Valid request attaches sanitized input and continues', () => {
    const sanitized = {
      name: 'Mouse inalámbrico',
      price: 25,
      description: 'Mouse recargable',
    };
    const validate = jest.fn().mockReturnValue(sanitized);
    const validator = { validate } as unknown as InputValidatorPort;
    const middleware = productValidationMiddleware({
      validator,
      source: 'body',
    });
    const request = {
      body: { name: '  Mouse inalámbrico  ', price: '25', extra: true },
    } as unknown as Request;
    const response = createResponseDouble();
    const next = jest.fn() as jest.MockedFunction<NextFunction>;

    middleware(request, response, next);

    expect(validate).toHaveBeenCalledWith(request.body);
    expect(
      (request as Request & { validatedBody?: unknown }).validatedBody,
    ).toBe(sanitized);
    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith();
    expect(response.status).not.toHaveBeenCalled();
  });

  it('Invalid request forwards the validation error', () => {
    const validationError = new ValidationError('Entrada inválida.', {
      price: 'El precio no es válido.',
    });
    const validate = jest.fn().mockImplementation(() => {
      throw validationError;
    });
    const validator = { validate } as unknown as InputValidatorPort;
    const middleware = productValidationMiddleware({
      validator,
      source: 'body',
    });
    const request = { body: { name: '', price: -1 } } as Request;
    const response = createResponseDouble();
    const next = jest.fn() as jest.MockedFunction<NextFunction>;

    middleware(request, response, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(validationError);
    expect(response.status).not.toHaveBeenCalled();
    expect(response.json).not.toHaveBeenCalled();
  });

  it('Unexpected validator failure is forwarded unchanged', () => {
    const unexpectedError = new Error('Fallo interno del validador.');
    const validate = jest.fn().mockImplementation(() => {
      throw unexpectedError;
    });
    const validator = { validate } as unknown as InputValidatorPort;
    const middleware = productValidationMiddleware({
      validator,
      source: 'params',
    });
    const request = { params: { id: '7' } } as unknown as Request;
    const response = createResponseDouble();
    const next = jest.fn() as jest.MockedFunction<NextFunction>;

    middleware(request, response, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(unexpectedError);
    expect(response.status).not.toHaveBeenCalled();
    expect(response.json).not.toHaveBeenCalled();
  });
});

// === ARCHIVO: src/acceptance/f3.test.ts ===
import { ValidationError } from '../domain/errors/validation-error';
import { HttpErrorMapper } from '../infrastructure/http/http-error.mapper';

describe('HttpErrorMapper', () => {
  it('Validation error maps to 400 with field details', () => {
    const mapper = new HttpErrorMapper();
    const fields = { price: 'El precio no puede ser negativo.' };
    const error = new ValidationError(
      'Revisa los datos del producto.',
      fields,
    );

    const result = mapper.map(error);

    expect(result.status).toBe(400);
    expect(result.body.error.code).toBe(error.code);
    expect(result.body.error.message).toBe(error.message);
    expect(result.body.error.fields).toEqual(fields);
  });

  it('Malformed JSON error maps to 400', () => {
    const mapper = new HttpErrorMapper();
    const error = Object.assign(
      new SyntaxError('Unexpected token } in JSON at position 18'),
      {
        status: 400,
        statusCode: 400,
        type: 'entity.parse.failed',
      },
    );

    const result = mapper.map(error);

    expect(result.status).toBe(400);
    expect(result.body.error.code).toBe('MALFORMED_JSON');
    expect(result.body.error.message).toMatch(/json/i);
  });

  it('Unknown error maps to 500', () => {
    const mapper = new HttpErrorMapper();

    const result = mapper.map(new Error('Fallo inesperado.'));

    expect(result.status).toBe(500);
    expect(result.body.error.code).toBe('INTERNAL_ERROR');
    expect(result.body.error.message).toMatch(/error interno/i);
  });

  it('Unknown error response hides internal details', () => {
    const mapper = new HttpErrorMapper();
    const sensitiveMessage = 'No se pudo abrir la conexión con credenciales privadas.';
    const error = new Error(sensitiveMessage);
    error.stack = `Error: ${sensitiveMessage}\n    at privateOperation (/srv/app/secret.ts:10:5)`;

    const result = mapper.map(error);
    const serializedBody = JSON.stringify(result.body);

    expect(result.status).toBe(500);
    expect(serializedBody).not.toContain(sensitiveMessage);
    expect(serializedBody).not.toContain('privateOperation');
    expect(serializedBody).not.toContain('/srv/app/secret.ts');
    expect(result.body.error).not.toHaveProperty('stack');
  });
});

// === ARCHIVO: src/application/ports/input-validator.port.ts ===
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

// === ARCHIVO: src/infrastructure/validation/input-validator.adapter.ts ===
import type { ProductInput } from '../../application/dto/product-input.dto';
import type { InputValidatorPort } from '../../application/ports/input-validator.port';
import { ProductValidator } from '../../application/validation/product.validator';

/**
 * Adaptador que conecta el puerto InputValidatorPort con la implementación
 * concreta del núcleo: ProductValidator.
 *
 * El adaptador no contiene reglas de negocio propias. Su única función es
 * enlazar las operaciones del puerto con el validador de aplicación, de modo
 * que el pipeline HTTP dependa del contrato y no de la implementación.
 * Los errores de campo se propagan sin envolver para conservar el detalle.
 */
export class InputValidatorAdapter implements InputValidatorPort {
  private readonly productValidator: ProductValidator;

  readonly validateCreate: InputValidatorPort['validateCreate'];
  readonly validateProductId: InputValidatorPort['validateProductId'];

  constructor(productValidator?: ProductValidator) {
    const candidate = productValidator ?? new ProductValidator();

    if (
      typeof candidate.validateCreate !== 'function' ||
      typeof candidate.validateProductId !== 'function'
    ) {
      throw new TypeError(
        'InputValidatorAdapter requiere un ProductValidator con validateCreate y validateProductId.',
      );
    }

    this.productValidator = candidate;

    // Cableado hacia la pieza dueña: el adaptador no redefine el comportamiento.
    this.validateCreate = (input: unknown): ProductInput =>
      this.productValidator.validateCreate(input);
    this.validateProductId = (id: unknown): number =>
      this.productValidator.validateProductId(id);
  }
}

/**
 * Fábrica usada por el composition root para mantener la construcción del
 * adaptador en un único lugar y tipar el resultado contra el puerto.
 */
export function createInputValidatorAdapter(
  productValidator?: ProductValidator,
): InputValidatorPort {
  return new InputValidatorAdapter(productValidator);
}

// === ARCHIVO: src/application/ports/error-mapper.port.ts ===
/**
 * Puerto de salida para traducir errores de dominio y de aplicación a una
 * representación HTTP segura.
 *
 * La capa de aplicación define el contrato y la infraestructura aporta el
 * adaptador concreto. Así el núcleo no conoce Express, el objeto Response ni
 * los detalles del mapeo de estados: solo recibe un estado y un cuerpo listos
 * para serializar.
 */

export const ERROR_MAPPER_PORT = Symbol('ERROR_MAPPER_PORT');

/** Cuerpo uniforme de error que consumen los clientes HTTP. */
export interface HttpErrorBodyRepresentation {
  error: {
    code: string;
    message: string;
    fields?: Record<string, string>;
  };
}

/** Representación neutral de una respuesta de error ya traducida. */
export interface HttpErrorResponse {
  status: number;
  body: HttpErrorBodyRepresentation;
}

/**
 * Traduce cualquier error capturado por el pipeline HTTP a una respuesta con
 * estado y cuerpo seguros para exponer al cliente, sin filtrar mensajes
 * internos ni trazas de ejecución.
 */
export interface ErrorMapperPort {
  map(error: unknown): HttpErrorResponse;
}

export type HttpErrorRepresentation = HttpErrorResponse;
export type ErrorMapper = ErrorMapperPort;
export type HttpErrorMapperPort = ErrorMapperPort;

// === ARCHIVO: src/infrastructure/http/error-mapper.adapter.ts ===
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

// === ARCHIVO: src/application/services/catalog-product.service.ts ===
import { Product } from '../../domain/product';
import {
  DuplicateProductNameError,
  ProductNotFoundError,
} from '../../domain/errors/product-input-exceptions';
import type { ProductInput as ProductInputDTO } from '../dto/product-input.dto';
import type { ProductRepositoryPort } from '../ports/product-repository.port';
import type { ProductServicePort } from '../ports/product-service.port';

export class CatalogProductService implements ProductServicePort {
  constructor(private readonly productRepository: ProductRepositoryPort) {}

  async listProducts(): Promise<Product[]> {
    return this.productRepository.findAll();
  }

  async getProductById(id: string): Promise<Product> {
    const product = await this.productRepository.findById(id);

    if (product === null) {
      throw new ProductNotFoundError(id);
    }

    return product;
  }

  async createProduct(input: ProductInputDTO): Promise<Product> {
    const product = Product.create({
      name: input.name,
      price: input.price,
      description: input.description,
    });

    await this.ensureNameIsAvailable(product.name);

    return this.productRepository.create(product);
  }

  async updateProduct(id: string, input: ProductInputDTO): Promise<Product> {
    const currentProduct = await this.getProductById(id);
    const replacement = currentProduct.replaceDetails({
      id: currentProduct.id,
      name: input.name,
      price: input.price,
      description: input.description,
    });

    await this.ensureNameIsAvailable(replacement.name, currentProduct.id);

    const updatedProduct = await this.productRepository.update(replacement);

    if (updatedProduct === null) {
      throw new ProductNotFoundError(id);
    }

    return updatedProduct;
  }

  async deleteProduct(id: string): Promise<void> {
    const wasDeleted = await this.productRepository.deleteById(id);

    if (!wasDeleted) {
      throw new ProductNotFoundError(id);
    }
  }

  private async ensureNameIsAvailable(
    name: string,
    excludedProductId?: string,
  ): Promise<void> {
    const products = await this.productRepository.findAll();
    const duplicatedProduct = products.find(
      (product) =>
        product.id !== excludedProductId && product.hasSameNameAs(name),
    );

    if (duplicatedProduct !== undefined) {
      throw new DuplicateProductNameError(name);
    }
  }
}

export default CatalogProductService;

// === ARCHIVO: src/infrastructure/http/error-handler.middleware.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { ErrorRequestHandler } from 'express';
import type { ErrorMapperPort } from '../../application/ports/error-mapper.port';

export interface ErrorHandlerDependencies {
  readonly errorMapper: ErrorMapperPort;
}

export type ErrorHandlerDependency = ErrorHandlerDependencies | ErrorMapperPort;

export function createErrorHandler(
  dependencies?: ErrorHandlerDependency,
): ErrorRequestHandler {
  throw new Error('TODO(reto): createErrorHandler');
}

export const errorHandler = createErrorHandler;

export const createErrorHandlerMiddleware = createErrorHandler;

export default createErrorHandler;

// === ARCHIVO: src/infrastructure/http/not-found.handler.ts ===
import type { RequestHandler } from 'express';

/**
 * Código de error estable para las solicitudes que no coinciden con ninguna ruta.
 * Se mantiene fuera del catálogo de ValidationError porque no es un fallo de
 * entrada del cliente, sino de direccionamiento.
 */
export const ROUTE_NOT_FOUND_CODE = 'ROUTE_NOT_FOUND';

export const DEFAULT_NOT_FOUND_MESSAGE = 'La ruta solicitada no existe en este servicio.';

/**
 * Cuerpo uniforme de error, alineado con la convención { error: { code, message } }
 * del proyecto: nunca expone stack ni mensajes internos.
 */
export interface NotFoundErrorBody {
  error: {
    code: string;
    message: string;
  };
}

export interface NotFoundHandlerOptions {
  /** Mensaje público; si llega vacío o con solo espacios se usa el mensaje por defecto. */
  message?: string;
  /** Rutas técnicas que no deben generar ruido de respuesta, por ejemplo /favicon.ico. */
  ignoredPaths?: readonly string[];
}

export function normalizeNotFoundMessage(message?: string): string {
  const trimmed = message?.trim();
  return trimmed !== undefined && trimmed.length > 0 ? trimmed : DEFAULT_NOT_FOUND_MESSAGE;
}

export function isIgnoredPath(path: string, ignoredPaths: readonly string[]): boolean {
  return ignoredPaths.some(
    (candidate) =>
      candidate.length > 0 && (path === candidate || path.startsWith(`${candidate}/`)),
  );
}

export function buildNotFoundBody(message: string): NotFoundErrorBody {
  return {
    error: {
      code: ROUTE_NOT_FOUND_CODE,
      message,
    },
  };
}

/**
 * Construye el middleware de cierre para peticiones sin ruta.
 * Las rutas ignoradas responden 204 sin cuerpo para no contaminar el contrato
 * de errores; el resto recibe 404 con el sobre de error estándar.
 * Los parámetros se tipan por contextualización del contrato RequestHandler.
 */
export function createNotFoundHandler(options: NotFoundHandlerOptions = {}): RequestHandler {
  const message = normalizeNotFoundMessage(options.message);
  const ignoredPaths = options.ignoredPaths ?? [];

  return function notFoundHandler(request, response): void {
    if (isIgnoredPath(request.path, ignoredPaths)) {
      response.status(204).end();
      return;
    }

    response.status(404).json(buildNotFoundBody(message));
  };
}

/**
 * Handler listo para montar al final de la cadena de rutas de Express.
 * Debe registrarse después de los routers de negocio y antes del manejador
 * centralizado de errores.
 */
export const notFoundHandler: RequestHandler = createNotFoundHandler();

export default notFoundHandler;

// === ARCHIVO: src/infrastructure/http/async-handler.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, RequestHandler } from 'express';

/**
 * Firma de una ruta asíncrona: recibe exactamente los mismos argumentos que
 * un RequestHandler de Express y devuelve una promesa.
 */
export type AsyncRequestHandler = (...args: Parameters<RequestHandler>) => Promise<unknown>;

/**
 * Adapta un handler asíncrono al contrato de Express 4 y entrega cualquier
 * rechazo al middleware de errores sin escribir una respuesta parcial.
 */
export function asyncHandler(handler: AsyncRequestHandler): RequestHandler {
  throw new Error('TODO(reto): asyncHandler');
}

export default asyncHandler;

// === ARCHIVO: src/infrastructure/http/product-maintenance.router.ts ===
import { Router } from 'express';
import type { Request, RequestHandler } from 'express';
import type { ProductInput } from '../../application/dto/product-input.dto';
import type { ProductServicePort } from '../../application/ports/product-service.port';
import { asyncHandler } from './async-handler';

export interface ProductMaintenanceRouterOptions {
  readonly validateBody?: RequestHandler;
  readonly validateParams?: RequestHandler;
}

export interface ProductMaintenanceRouterDependencies
  extends ProductMaintenanceRouterOptions {
  readonly productService: ProductServicePort;
  readonly [key: string]: unknown;
}

interface ResolvedMaintenanceDependencies {
  readonly productService: ProductServicePort;
  readonly bodyValidation?: RequestHandler;
  readonly paramsValidation?: RequestHandler;
}

type RequestWithValidatedValues = Request & {
  validated?: unknown;
  validatedInput?: unknown;
  validatedBody?: unknown;
  validatedParams?: unknown;
  validatedId?: unknown;
  sanitizedInput?: unknown;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object';
}

function isProductServicePort(value: unknown): value is ProductServicePort {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.listProducts === 'function' &&
    typeof value.getProductById === 'function' &&
    typeof value.createProduct === 'function' &&
    typeof value.updateProduct === 'function' &&
    typeof value.deleteProduct === 'function'
  );
}

function isProductInput(value: unknown): value is ProductInput {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.name === 'string' &&
    typeof value.price === 'number' &&
    typeof value.description === 'string'
  );
}

function copyProductInput(input: ProductInput): ProductInput {
  return {
    name: input.name,
    price: input.price,
    description: input.description,
  };
}

function findMiddleware(
  dependencies: ProductMaintenanceRouterDependencies,
  names: readonly string[],
): RequestHandler | undefined {
  for (const name of names) {
    const candidate: unknown = dependencies[name];
    if (typeof candidate === 'function') {
      return candidate as RequestHandler;
    }
  }

  return undefined;
}

function resolveDependencies(
  dependencies: ProductMaintenanceRouterDependencies | ProductServicePort,
  extra?: RequestHandler | ProductMaintenanceRouterOptions,
): ResolvedMaintenanceDependencies {
  const extraMiddleware = typeof extra === 'function' ? extra : undefined;
  const extraOptions =
    extra !== undefined && typeof extra === 'object' ? extra : undefined;

  if (isProductServicePort(dependencies)) {
    return {
      productService: dependencies,
      bodyValidation: extraMiddleware,
      paramsValidation: extraMiddleware,
    };
  }

  return {
    productService: dependencies.productService,
    bodyValidation:
      extraMiddleware ??
      extraOptions?.validateBody ??
      findMiddleware(dependencies, [
        'validateBody',
        'validateProductBody',
        'bodyValidation',
        'validationMiddleware',
      ]),
    paramsValidation:
      extraMiddleware ??
      extraOptions?.validateParams ??
      findMiddleware(dependencies, [
        'validateParams',
        'validateProductParams',
        'paramsValidation',
        'validationMiddleware',
      ]),
  };
}

function resolveProductInput(request: Request): ProductInput {
  const validatedRequest = request as RequestWithValidatedValues;
  const candidates: unknown[] = [
    validatedRequest.validatedBody,
    validatedRequest.validatedInput,
    validatedRequest.sanitizedInput,
    validatedRequest.validated,
    request.body,
  ];

  for (const candidate of candidates) {
    if (isProductInput(candidate)) {
      return copyProductInput(candidate);
    }
  }

  return request.body as ProductInput;
}

function readIdentifier(value: unknown): string | undefined {
  if (typeof value === 'string' && value.trim().length > 0) {
    return value;
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value);
  }

  if (!isRecord(value)) {
    return undefined;
  }

  for (const key of ['id', 'productId', 'validatedId']) {
    const nested = value[key];
    if (typeof nested === 'string' && nested.trim().length > 0) {
      return nested;
    }
    if (typeof nested === 'number' && Number.isFinite(nested)) {
      return String(nested);
    }
  }

  return undefined;
}

function resolveProductId(request: Request): string {
  const validatedRequest = request as RequestWithValidatedValues;
  const candidates: unknown[] = [
    validatedRequest.validatedId,
    validatedRequest.validatedParams,
    request.params.id,
  ];

  for (const candidate of candidates) {
    const identifier = readIdentifier(candidate);
    if (identifier !== undefined) {
      return identifier;
    }
  }

  return request.params.id;
}

export function createProductMaintenanceRouter(
  dependencies: ProductMaintenanceRouterDependencies | ProductServicePort,
  extra?: RequestHandler | ProductMaintenanceRouterOptions,
): Router {
  const resolved = resolveDependencies(dependencies, extra);
  const router = Router();

  const updateHandlers: RequestHandler[] = [];
  if (resolved.paramsValidation) {
    updateHandlers.push(resolved.paramsValidation);
  }
  if (resolved.bodyValidation) {
    updateHandlers.push(resolved.bodyValidation);
  }

  router.put(
    '/products/:id',
    ...updateHandlers,
    asyncHandler(async (request, response) => {
      const product = await resolved.productService.updateProduct(
        resolveProductId(request),
        resolveProductInput(request),
      );

      response.status(200).json({ data: product });
    }),
  );

  const deleteHandlers: RequestHandler[] = [];
  if (resolved.paramsValidation) {
    deleteHandlers.push(resolved.paramsValidation);
  }

  router.delete(
    '/products/:id',
    ...deleteHandlers,
    asyncHandler(async (request, response) => {
      await resolved.productService.deleteProduct(resolveProductId(request));
      response.status(204).send();
    }),
  );

  return router;
}

export const createMaintenanceProductRouter = createProductMaintenanceRouter;
export default createProductMaintenanceRouter;

// === ARCHIVO: src/app.ts ===
import express, { type Express, type RequestHandler } from 'express';

import type { ErrorMapperPort } from './application/ports/error-mapper.port';
import type { InputValidatorPort } from './application/ports/input-validator.port';
import type { ProductRepositoryPort } from './application/ports/product-repository.port';
import type { ProductServicePort } from './application/ports/product-service.port';
import { CatalogProductService } from './application/services/catalog-product.service';
import { HttpErrorMapperAdapter } from './infrastructure/http/error-mapper.adapter';
import { createErrorHandlerMiddleware } from './infrastructure/http/error-handler.middleware';
import {
  notFoundHandler,
  type NotFoundHandlerOptions,
} from './infrastructure/http/not-found.handler';
import { createProductMaintenanceRouter } from './infrastructure/http/product-maintenance.router';
import { createProductValidationMiddleware } from './infrastructure/http/product-validation.middleware';
import { createProductRouter } from './infrastructure/http/product.router';
import { InMemoryProductRepository } from './infrastructure/persistence/in-memory-product.repository';
import { InputValidatorAdapter } from './infrastructure/validation/input-validator.adapter';

export interface AppDependencies {
  readonly productService?: ProductServicePort;
  readonly productRepository?: ProductRepositoryPort;
  readonly inputValidator?: InputValidatorPort;
  readonly errorMapper?: ErrorMapperPort;
}

type NotFoundHandlerFactory = (options?: NotFoundHandlerOptions) => RequestHandler;

function isProductServicePort(
  value: AppDependencies | ProductServicePort,
): value is ProductServicePort {
  const candidate = value as Partial<ProductServicePort>;

  return (
    typeof candidate.listProducts === 'function' &&
    typeof candidate.getProductById === 'function' &&
    typeof candidate.createProduct === 'function' &&
    typeof candidate.updateProduct === 'function' &&
    typeof candidate.deleteProduct === 'function'
  );
}

function resolveProductService(dependencies: AppDependencies): ProductServicePort {
  if (dependencies.productService) {
    return dependencies.productService;
  }

  const productRepository =
    dependencies.productRepository ?? new InMemoryProductRepository();

  return new CatalogProductService(productRepository);
}

function lazyRequestHandler(factory: () => RequestHandler): RequestHandler {
  let resolved: RequestHandler | undefined;

  return (request, response, next) => {
    let handler: RequestHandler;

    try {
      handler = resolved ?? factory();
    } catch (error) {
      next(error);
      return;
    }

    if (typeof handler !== 'function') {
      next(new Error('The middleware factory did not return a request handler.'));
      return;
    }

    resolved = handler;
    handler(request, response, next);
  };
}

function resolveNotFoundHandler(): RequestHandler {
  const candidate = notFoundHandler as unknown as
    | RequestHandler
    | NotFoundHandlerFactory;

  if (candidate.length <= 1) {
    return (candidate as NotFoundHandlerFactory)({});
  }

  return candidate as RequestHandler;
}

export function createApp(dependencies?: AppDependencies): Express;
export function createApp(
  productService: ProductServicePort,
  inputValidator?: InputValidatorPort,
  errorMapper?: ErrorMapperPort,
): Express;
export function createApp(
  dependenciesOrProductService: AppDependencies | ProductServicePort = {},
  inputValidator?: InputValidatorPort,
  errorMapper?: ErrorMapperPort,
): Express {
  const dependencies: AppDependencies = isProductServicePort(
    dependenciesOrProductService,
  )
    ? {
        productService: dependenciesOrProductService,
        inputValidator,
        errorMapper,
      }
    : dependenciesOrProductService;

  const productService = resolveProductService(dependencies);
  const resolvedInputValidator =
    dependencies.inputValidator ?? new InputValidatorAdapter();
  const resolvedErrorMapper =
    dependencies.errorMapper ?? new HttpErrorMapperAdapter();

  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  app.get('/health', (_request, response) => {
    response.status(200).json({ data: { status: 'ok' } });
  });

  // Las rutas de lectura/creación y los adaptadores de validación se construyen
  // de forma perezosa para que el arranque no dependa de las piezas de práctica.
  const validateBody = lazyRequestHandler(() =>
    createProductValidationMiddleware({
      validator: resolvedInputValidator,
      source: 'body',
    }),
  );
  const validateParams = lazyRequestHandler(() =>
    createProductValidationMiddleware({
      validator: resolvedInputValidator,
      source: 'params',
    }),
  );

  const productRouter = lazyRequestHandler(() =>
    createProductRouter({ productService }),
  );
  const maintenanceRouter = createProductMaintenanceRouter({
    productService,
    validateBody,
    validateParams,
  });

  app.use(productRouter);
  app.use(maintenanceRouter);

  // El 404 se registra después de las rutas y el manejador de errores al final,
  // de modo que tanto los fallos de Express como los del dominio usen el mismo contrato.
  app.use(resolveNotFoundHandler());
  app.use(createErrorHandlerMiddleware({ errorMapper: resolvedErrorMapper }));

  return app;
}

export default createApp;

// === ARCHIVO: src/server.ts ===
import { createServer, type Server } from 'node:http';

import type { Express } from 'express';

import type { ErrorMapperPort } from './application/ports/error-mapper.port';
import type { InputValidatorPort } from './application/ports/input-validator.port';
import type { ProductRepositoryPort } from './application/ports/product-repository.port';
import type { ProductServicePort } from './application/ports/product-service.port';
import { CatalogProductService } from './application/services/catalog-product.service';
import { HttpErrorMapperAdapter } from './infrastructure/http/error-mapper.adapter';
import { InMemoryProductRepository } from './infrastructure/persistence/in-memory-product.repository';
import { InputValidatorAdapter } from './infrastructure/validation/input-validator.adapter';
import { createApp, type AppDependencies } from './app';

export { createApp };
export type { AppDependencies };

export const DEFAULT_PORT = 3000;
export const DEFAULT_HOST = '0.0.0.0';

export interface ServerComposition {
  readonly productRepository: ProductRepositoryPort;
  readonly productService: ProductServicePort;
  readonly inputValidator: InputValidatorPort;
  readonly errorMapper: ErrorMapperPort;
}

export interface ServerOptions {
  readonly port?: number;
  readonly host?: string;
  readonly dependencies?: AppDependencies;
}

export function createApplicationDependencies(): ServerComposition {
  const productRepository = new InMemoryProductRepository();
  const productService = new CatalogProductService(productRepository);
  const inputValidator = new InputValidatorAdapter();
  const errorMapper = new HttpErrorMapperAdapter();

  return {
    productRepository,
    productService,
    inputValidator,
    errorMapper,
  };
}

export function createApplication(
  dependencies: AppDependencies = createApplicationDependencies(),
): Express {
  return createApp(dependencies);
}

export function createHttpServer(application: Express): Server;
export function createHttpServer(dependencies?: AppDependencies): Server;
export function createHttpServer(
  applicationOrDependencies: Express | AppDependencies = createApplicationDependencies(),
): Server {
  const application =
    typeof applicationOrDependencies === 'function'
      ? (applicationOrDependencies as Express)
      : createApp(applicationOrDependencies);

  return createServer(application);
}

export function startServer(options?: ServerOptions): Server;
export function startServer(port?: number, host?: string): Server;
export function startServer(
  optionsOrPort: ServerOptions | number = {},
  host: string = DEFAULT_HOST,
): Server {
  const options: ServerOptions =
    typeof optionsOrPort === 'number'
      ? { port: optionsOrPort, host }
      : optionsOrPort;

  const dependencies =
    options.dependencies ?? createApplicationDependencies();
  const server = createHttpServer(dependencies);
  const port = options.port ?? DEFAULT_PORT;
  const hostname = options.host ?? DEFAULT_HOST;

  server.listen(port, hostname, () => {
    const address = server.address();
    const boundPort =
      typeof address === 'object' && address !== null ? address.port : port;

    console.log(`[server] listening on http://${hostname}:${boundPort}`);
  });

  return server;
}

// === ARCHIVO: src/main.ts ===
import type { Server } from 'node:http';

import { DEFAULT_HOST, DEFAULT_PORT, startServer } from './server';

export function parsePort(rawValue: string | undefined): number {
  if (rawValue === undefined || rawValue.trim() === '') {
    return DEFAULT_PORT;
  }

  const port = Number(rawValue);

  if (!Number.isInteger(port) || port < 0 || port > 65_535) {
    console.warn(`[server] invalid PORT "${rawValue}", using ${DEFAULT_PORT}`);
    return DEFAULT_PORT;
  }

  return port;
}

export function parseHost(rawValue: string | undefined): string {
  const host = rawValue?.trim();
  return host && host.length > 0 ? host : DEFAULT_HOST;
}

function registerShutdownHandlers(server: Server): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    console.log(`[server] received ${signal}, closing HTTP server`);

    server.close((error) => {
      if (error) {
        console.error('[server] failed to close HTTP server', error);
        process.exitCode = 1;
        return;
      }

      console.log('[server] HTTP server closed');
    });
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

export function bootstrap(): Server {
  const port = parsePort(process.env.PORT);
  const host = parseHost(process.env.HOST);
  const server = startServer({ port, host });

  server.on('error', (error: Error) => {
    console.error('[server] HTTP server error', error);
    process.exitCode = 1;
  });

  registerShutdownHandlers(server);

  return server;
}

if (require.main === module) {
  try {
    bootstrap();
  } catch (error) {
    console.error('[server] failed to start', error);
    process.exitCode = 1;
  }
}
```
