---
titulo: "Empezando con Home Assistant"
resumen: "Primeros pasos para automatizar la casa sin depender de la nube."
fecha: 2026-12-02
tema: domotica
---

Post de ejemplo sobre domótica.

## Mi primera automatización

Encender la luz del pasillo al detectar movimiento, solo de noche:

```yaml
automation:
  - alias: Luz pasillo nocturna
    trigger:
      - platform: state
        entity_id: binary_sensor.movimiento_pasillo
        to: "on"
    condition:
      - condition: sun
        after: sunset
    action:
      - service: light.turn_on
        target:
          entity_id: light.pasillo
```
