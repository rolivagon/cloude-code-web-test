# 🎮 Retro Platformer - Juego 2D

Un juego de plataformas retro 2D creado con Kaboom.js, con estética clásica de arcade.

## 🚀 Características

- **Gráficos retro**: Estilo pixel art clásico con efectos CRT
- **Física realista**: Gravedad, saltos y colisiones
- **Enemigos con IA**: Patrullan las plataformas automáticamente
- **Sistema de puntuación**: Recoge monedas para aumentar tu score
- **Efectos visuales**: Glow, sombras y efectos de pantalla retro
- **Sonidos sintetizados**: Audio generado proceduralmente

## 🎯 Objetivo

Recoge todas las monedas del nivel mientras evitas a los enemigos para llegar a la meta dorada.

## 🕹️ Controles

| Acción | Teclas |
|--------|--------|
| **Mover izquierda** | ← o A |
| **Mover derecha** | → o D |
| **Saltar** | ↑, W o ESPACIO |
| **Reiniciar** | ESPACIO (en pantalla de fin) |

## 📋 Elementos del juego

- 🟦 **Jugador**: Cuadrado azul con cara
- 🟩 **Plataformas**: Bloques verdes sólidos
- 🪙 **Monedas**: Recógelas para sumar puntos (10 pts c/u)
- 🟥 **Enemigos**: Evítalos o perderás
- 🟨 **Meta**: Llega aquí después de recoger todas las monedas

## 🛠️ Tecnologías utilizadas

- **Kaboom.js**: Motor de juegos 2D
- **JavaScript**: Lógica del juego
- **HTML5 Canvas**: Renderizado gráfico
- **CSS3**: Efectos visuales y estilo retro
- **Web Audio API**: Sonidos sintetizados

## 🚀 Cómo jugar

### Opción 1: Abrir directamente
1. Abre el archivo `index.html` en tu navegador web

### Opción 2: Servidor local
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (si tienes http-server instalado)
npx http-server

# Con PHP
php -S localhost:8000
```

Luego abre tu navegador en `http://localhost:8000`

## 📁 Estructura del proyecto

```
.
├── index.html      # Página principal
├── game.js         # Lógica del juego
├── style.css       # Estilos retro
└── README.md       # Este archivo
```

## 🎨 Características visuales

- **Fuente retro**: Press Start 2P (estilo arcade)
- **Efectos de glow**: Texto brillante con sombras neón
- **Efecto CRT**: Líneas de escaneo simuladas
- **Parpadeo**: Efecto de pantalla vintage
- **Colores neón**: Verde fosforito característico de monitores antiguos

## 🎵 Sistema de audio

Los sonidos están generados proceduralmente usando Web Audio API:
- Ondas cuadradas para efectos retro
- Pitch alto para recolección de monedas
- Volumen y duración configurables

## 🔧 Personalización

### Modificar el nivel
Edita el array `level` en `game.js`:
```javascript
const level = [
    "                                        ",
    "           $     $                      ",
    "     =====       =====    ========      ",
    // ... más líneas
];
```

**Símbolos:**
- `=` : Plataforma
- `$` : Moneda
- `^` : Enemigo
- `@` : Meta
- ` ` : Espacio vacío

### Ajustar dificultad
En `game.js`, modifica:
```javascript
// Velocidad del jugador
speed: 200,

// Fuerza del salto
jumpForce: 500,

// Velocidad de enemigos
speed: 50,

// Gravedad
setGravity(1200);
```

## 🐛 Solución de problemas

**El juego no carga:**
- Asegúrate de tener conexión a internet (Kaboom.js se carga desde CDN)
- Abre la consola del navegador (F12) para ver errores

**Los controles no responden:**
- Haz clic en el canvas del juego para darle foco
- Verifica que no haya otras aplicaciones capturando el teclado

**Rendimiento lento:**
- Cierra otras pestañas del navegador
- Reduce la escala en `kaboom()` de 2 a 1

## 🎓 Aprendizaje

Este proyecto es excelente para aprender:
- Desarrollo de juegos en JavaScript
- Uso de Kaboom.js
- Física y colisiones 2D
- Diseño de niveles
- Programación orientada a componentes
- Web Audio API

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Siéntete libre de:
- Agregar nuevos niveles
- Mejorar los gráficos
- Añadir power-ups
- Implementar más enemigos
- Crear un sistema de vidas

## 🎮 ¡Diviértete jugando!

¿Puedes recolectar todas las monedas sin caer o chocar con los enemigos?
