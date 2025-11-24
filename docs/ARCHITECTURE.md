# Arquitectura del Proyecto

Este proyecto sigue una **Clean Architecture** estricta, diseñada para garantizar mantenibilidad, testabilidad y desacoplamiento.

## 🏗️ Estructura de Capas

El código se organiza en 4 capas concéntricas, respetando la Regla de Dependencia (las capas internas no conocen a las externas).

```
src/
├── domain/                 # 🟡 Capa de Dominio (Pura, sin dependencias externas)
│   ├── entities/           # Entidades de negocio (Booking, Property, User)
│   ├── value-objects/      # Objetos inmutables (Email, DateRange, Money)
│   ├── repositories/       # Interfaces (contratos) para persistencia
│   └── services/           # Lógica de dominio pura
│
├── application/            # 🟢 Capa de Aplicación (Orquestación)
│   ├── use-cases/          # Casos de Uso (CreateBooking, CancelBooking)
│   └── dtos/               # Data Transfer Objects
│
├── infrastructure/         # 🔵 Capa de Infraestructura (Implementación)
│   ├── repositories/       # Implementación de repositorios (Supabase)
│   ├── services/           # Servicios externos (MercadoPago, Email)
│   └── container/          # Inyección de Dependencias (DI Container)
│
└── presentation/           # 🔴 Capa de Presentación (UI & Framework)
    ├── components/         # Componentes React (Dumb & Smart)
    ├── hooks/              # Custom Hooks (conectan UI con Application)
    └── app/                # Next.js App Router
```

## 📏 Estándares de Código

### 1. Principios SOLID
*   **SRP:** Cada clase/función tiene una única responsabilidad.
*   **OCP:** Abierto a extensión, cerrado a modificación.
*   **LSP:** Las implementaciones deben ser sustituibles por sus interfaces.
*   **ISP:** Interfaces pequeñas y específicas.
*   **DIP:** Depender de abstracciones, no de concreciones.

### 2. Regla de "No Barrel Files"
🚫 **PROHIBIDO:** Usar archivos `index.ts` para re-exportar módulos de una carpeta completa.
✅ **CORRECTO:** Importar explícitamente desde el archivo fuente.

```typescript
// ❌ Mal (Barrel File)
import { Booking } from '@/domain';

// ✅ Bien (Explícito)
import { Booking } from '@/domain/entities/Booking';
```
**Razón:** Facilita el Tree Shaking, evita dependencias circulares y hace explícito el origen del código.

### 3. Inyección de Dependencias
No instanciar servicios o repositorios directamente en los componentes o casos de uso. Usar el contenedor de dependencias (`infrastructure/container`).

## 🔄 Flujo de Datos

1.  **UI:** El usuario interactúa con un componente (`BookingForm`).
2.  **Presentation:** El componente llama a un Hook (`useBooking`).
3.  **Application:** El Hook ejecuta un Caso de Uso (`CreateBookingUseCase`).
4.  **Domain:** El Caso de Uso orquesta Entidades y Servicios de Dominio.
5.  **Infrastructure:** Los Repositorios persisten la data (Supabase).

## 🧪 Testing
*   **Unit Tests:** Para Entidades, Value Objects y Casos de Uso (Jest).
*   **Integration Tests:** Para Repositorios e Infraestructura.
