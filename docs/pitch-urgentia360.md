# Urgentia360 — Seguimiento operativo de urgencias y detección de cuellos de botella

## Propuesta en una frase

**Urgentia360** es un sistema de trazabilidad por código QR que registra tiempos de entrada y salida en cada etapa del flujo de urgencias —**turno → triage → admisión → consulta → ayudas diagnósticas → valoración → egreso**— para detectar cuellos de botella y apoyar decisiones gerenciales, **sin intervenir en decisiones clínicas**.

> **Alcance operativo:** Urgentia360 mide tiempos y flujo del servicio; no diagnostica, no prioriza clínicamente y no reemplaza el criterio del equipo de salud. El triage es obligatorio y siempre lo realiza el profesional habilitado.

---

## Flujo trazado por código QR

```text
[0. Turno] → [1. Triage] → [2. Admisión] → [3. Consulta] → [4. Ayudas diagnósticas] → [5. Valoración] → [6. Egreso]
```

Cada lectura de QR marca de forma objetiva el paso del paciente por una estación, generando marcas de tiempo continuas sin introducir formularios adicionales.

---

## Ventajas

- **Visibilidad en tiempo real:** monitoreo continuo de la carga del servicio, la ocupación por etapa y la evolución de la demanda durante la jornada.
- **Detección objetiva de cuellos de botella:** identifica con precisión en qué etapa y franja horaria se acumulan las demoras, sustituyendo percepciones por evidencia medible.
- **Bajo costo de adopción (escaneo QR sin formularios):** operación de fricción mínima basada en lecturas rápidas de QR, sin cargas de digitación para el personal asistencial.
- **No invade lo clínico:** opera exclusivamente sobre la trazabilidad administrativa y operativa, respetando la autonomía médica y los protocolos clínicos vigentes.
- **Indicadores accionables para gerencia y acreditación:** entrega métricas de tiempos de espera, cumplimiento de acuerdos de nivel de servicio (ANS) y desempeño por etapa útiles para toma de decisiones, comités de calidad y procesos de acreditación.
- **Mejora la experiencia del acompañante:** reduce la incertidumbre en sala de espera al ofrecer visibilidad del estado operativo del turno, sin exponer información clínica ni datos de otros pacientes.
- **Arquitectura simple y escalable por módulos:** diseño desacoplado que permite iniciar con un piloto acotado y escalar progresivamente a nuevas sedes o capacidades.

---

## Desventajas y riesgos

- **Dependencia de la disciplina de escaneo (riesgo principal):** la confiabilidad del sistema depende de que el personal escanee puntualmente en cada punto de control; omisiones o registros tardíos distorsionan los tiempos medidos.
- **Los datos operativos no explican causas:** el sistema evidencia *dónde* y *cuándo* ocurre una congestión, pero no determina por sí solo la causa raíz (complejidad clínica, déficit de recurso, fallas logísticas); requiere análisis del equipo coordinador.
- **Costo de cambio cultural:** incorporar un hábito nuevo en un entorno de alta presión asistencial exige acompañamiento constante, liderazgo visible y adopción progresiva.
- **Riesgo de uso punitivo de los datos:** si los indicadores se emplean para señalar o sancionar personas en lugar de corregir procesos, se genera resistencia y riesgo de manipulación de registros.
- **Posible duplicación con el HIS:** si no se delimitan bien las fronteras o la integración con el sistema de historia clínica (HIS), pueden coexistir registros paralelos que generen fricción operativa.
- **Requisitos de seguridad y privacidad (habeas data / Ley 1581 de 2012, Colombia):** demanda operación en red interna protegida, minimización de datos personales, control estricto de accesos y cumplimiento normativo sobre el tratamiento de datos en salud.

---

## Recursos e infraestructura

### Hardware por sede

| Componente | Cantidad / alcance | Función principal |
|---|---|---|
| Impresora térmica QR (punto 0) | 1 unidad por punto de recepción | Emisión del tiquete o manilla con código QR único al asignar el turno. |
| Lectores QR / tablets | 6–10 dispositivos por sede | Registro rápido de entrada y salida en cada etapa del flujo de urgencias. |
| Pantalla de sala de espera | 1 o más pantallas en zona de espera | Visualización clara del llamado de turnos y estado operativo general. |
| Servidor / máquina virtual (VM) | 1 VM dedicada (on-premise o nube privada) | Alojamiento seguro de los servicios, la base de datos y los tableros internos. |

### Software e infraestructura tecnológica

| Capa | Especificación | Propósito |
|---|---|---|
| Red y seguridad perimetral | Red interna cifrada (VLAN dedicada + TLS), sin exposición pública | Garantizar confidencialidad del tráfico y aislamiento frente a Internet. |
| Backend y datos | API REST + PostgreSQL + WebSockets | Registro transaccional de eventos, cálculo de indicadores y actualización en tiempo real. |
| Frontend | Aplicación web React responsive | Interfaz ágil para estaciones de escaneo, tableros gerenciales y consulta en sala/móvil. |
| Control de acceso | Autenticación y autorización por roles | Segregar permisos entre operación, coordinación, gerencia y administración técnica. |
| Continuidad operativa | Respaldos automatizados y monitoreo | Asegurar disponibilidad del servicio, trazabilidad de incidentes y recuperación ante fallas. |

### Equipo humano

| Rol | Dedicación / perfil | Responsabilidad |
|---|---|---|
| Desarrollo | 1–2 desarrolladores full stack | Implementación de backend, frontend, integraciones y mantenimiento evolutivo. |
| Diseño UX/UI | 1 diseñador de experiencia e interfaz | Flujos de escaneo de mínima fricción, tableros claros y señalización para acompañantes. |
| Líder clínico-administrativo | 1 referente institucional | Gobierno funcional, validación de etapas e indicadores y liderazgo del cambio cultural. |
| Capacitación | Plan de inducción por turnos | Entrenamiento práctico al personal asistencial y administrativo en el uso del escaneo QR. |
| Soporte | Mesa de ayuda técnico-operativa | Acompañamiento en arranque, atención de incidencias de hardware/software y continuidad. |

### Fases de implementación

| Fase | Objetivo | Entregables clave |
|---|---|---|
| **1. Piloto** | Validar operación real en un entorno acotado (una sede o franja controlada). | Despliegue de hardware base, capacitación inicial, medición de adherencia al escaneo y calibración de indicadores. |
| **2. Consolidación** | Estabilizar la operación continua 24/7 y el uso gerencial de la información. | Tableros adoptados en comités operativos, rutinas de respaldo/monitoreo y evaluación de integración con el HIS. |
| **3. Escalamiento** | Replicar el modelo en nuevas sedes y habilitar módulos complementarios. | Estándar de despliegue multisede, comparativos entre centros y evolución modular según necesidades institucionales. |

---

## Cierre

El diferencial de **Urgentia360** es **convertir un proceso invisible en datos accionables con intervención mínima**. Su valor no radica en complejizar la operación con software pesado, sino en hacer medible el flujo real de urgencias mediante un gesto simple.

El éxito de la implementación depende de tres condiciones clave: **disciplina de escaneo** en cada punto de control, **uso no punitivo de los datos** orientado a mejorar procesos y **voluntad gerencial** para convertir los hallazgos en decisiones oportunas.
