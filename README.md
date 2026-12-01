# NutriFitTrack_Front

Frontend de **NutriFit Track** (Incremento 1): interfaz web para la búsqueda, visualización y filtrado de alimentos y supermercados.

## ¿Qué hace este repositorio?
Implementa la aplicación cliente en **Angular**, conectada mediante peticiones HTTP a la API REST del backend (`NutriFitTrack_Back`) para mostrar en tiempo real los datos almacenados en MySQL.

## Tecnologías utilizadas
- **Framework:** Angular
- **Lenguajes:** TypeScript, HTML5, CSS3
- **Comunicación con API:** `HttpClient`

## Estructura del código
- `src/`: Contiene los componentes de la interfaz, servicios de conexión con la API, modelos de datos, hojas de estilos e `index.html`.
- `public/`: Recursos estáticos e imágenes de la aplicación.
- `angular.json` y `tsconfig*.json`: Configuración de compilación y estructura del proyecto Angular.
- `package.json` / `package-lock.json`: Dependencias del cliente.

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
