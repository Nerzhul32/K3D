# Guia de uso de gstack

## Que se instalo

- `gstack` esta instalado en `C:\Users\sebas\gstack`.
- Sus habilidades estan registradas para Codex CLI en `C:\Users\sebas\.codex\skills`.
- Bun, Node.js, Git Bash y Codex CLI ya estan instalados.
- El proyecto recomienda gstack a los colaboradores mediante [CLAUDE.md](CLAUDE.md).

`gstack` no cambia la aplicacion por si solo. Agrega flujos especializados a un agente compatible. En este equipo se usa con **Codex CLI**.

## Primer inicio

1. Abre una terminal nueva en VS Code para que tome las variables de entorno actualizadas.
2. Ejecuta lo siguiente desde la raiz del proyecto:

```powershell
cd D:\Proyectos\k3D
codex
```

3. En el primer uso, Codex solicitara iniciar sesion. Completa ese paso directamente en la terminal o navegador que abra Codex. No pegues claves, tokens ni contrasenas en el chat.
4. Una vez dentro de Codex, escribe una skill seguida de la tarea. Por ejemplo:

```text
/review Revisa los cambios actuales antes de subirlos.
```

Para salir de Codex, usa `Ctrl+C` o el comando de salida que indique la CLI.

## Flujo recomendado

Para un cambio nuevo:

```text
/office-hours Quiero agregar [funcionalidad]. Ayudame a definir el problema y el alcance.
/plan-eng-review Revisa el plan y define arquitectura, riesgos y pruebas.
```

Implementa el plan dentro de Codex y luego ejecuta:

```text
/review Revisa los cambios actuales y corrige los problemas claros.
/qa Prueba la aplicacion local en http://localhost:PUERTO.
/ship Prepara los cambios para una revision o pull request.
```

Para una correccion puntual:

```text
/investigate El calculo de cotizaciones muestra un valor incorrecto cuando [caso]. Encuentra la causa raiz antes de editar.
```

Despues de aplicar la correccion:

```text
/qa Prueba el flujo de cotizacion afectado.
/review Revisa el diff actual.
```

## Comandos mas utiles

| Skill | Cuando usarla |
| --- | --- |
| `/office-hours` | Aclarar una idea antes de programar. |
| `/autoplan` | Obtener una revision de producto, diseno e ingenieria para un plan. |
| `/plan-eng-review` | Validar arquitectura, casos limite y pruebas. |
| `/review` | Revisar el diff actual antes de integrar cambios. |
| `/investigate` | Depurar un error de forma sistematica antes de intentar arreglos. |
| `/qa URL` | Probar la aplicacion en un navegador real; usa la URL local o de staging. |
| `/qa-only URL` | Generar un reporte de QA sin editar codigo. |
| `/browse` | Navegar, inspeccionar y capturar paginas con el navegador de gstack. |
| `/cso` | Ejecutar una revision de seguridad enfocada en riesgos reales. |
| `/ship` | Preparar una entrega: pruebas, cobertura, diff y PR. |
| `/design-review` | Auditar y mejorar la interfaz despues de implementar una vista. |
| `/gstack-upgrade` | Actualizar gstack desde una sesion de Codex. |

## Ejemplos para este proyecto

Desde Codex, en `D:\Proyectos\k3D`:

```text
/review Revisa los cambios en index.html, js/ui.js y js/utils.js. Busca regresiones en cotizaciones, navegacion y localStorage.
```

```text
/qa http://localhost:5500 Verifica crear una cotizacion, cambiar su estado, exportar PDF y respaldar los datos.
```

```text
/investigate El buscador global no encuentra un trabajo recien creado. Traza el dato desde el formulario hasta localStorage y la UI antes de modificar archivos.
```

## Actualizar gstack

Ejecuta en Git Bash o desde PowerShell usando Git Bash:

```powershell
& 'C:\Git\bin\bash.exe' -lc 'export PATH="/c/Users/sebas/.bun/bin:$PATH"; cd ~/gstack; git pull --ff-only; ./setup --host codex'
```

En Windows, vuelve a ejecutar `setup --host codex` despues de cada actualizacion para regenerar las skills correctamente.

## Limites de la integracion

- Las skills se usan dentro de `codex`, no directamente en GitHub Copilot Chat de VS Code.
- Para que `/qa` pruebe la interfaz, primero inicia un servidor local de la aplicacion y proporciona la URL correcta.
- `/ship` puede preparar cambios y un PR; revisa siempre el diff y los comandos propuestos antes de aceptar un commit, push o despliegue.
- El modo de equipo es opcional: otros colaboradores pueden trabajar sin gstack.