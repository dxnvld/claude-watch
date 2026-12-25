# Pluma

El código que Claude escribe, en vivo, en un panel junto al chat de Claude Code. Cada archivo terminado se vuelve una pluma, cada línea una barba con sus colores, y todas juntas forman el ala de la sesión.

## Instalar

En una terminal, dentro de Claude Code:

```
/plugin install pluma --marketplace dxnvld/claude-watch
```

## Usar

- `/pluma` abre el panel. En la app de escritorio se abre solo, como widget flotante.
- En el teléfono, mientras Claude escribe código, sale además una franja encima del mensaje.

## Cambiarla

```
claude --plugin-dir pluma        # probarla desde la carpeta
claude plugin test pluma         # pruebas
claude plugin validate pluma     # manifiesto y ganchos
```

`hooks/register.tsx` sigue el texto que llega, `hooks/view.tsx` dibuja el panel, `hooks/wing.ts` el ala y `hooks/palette.ts` guarda los colores.
