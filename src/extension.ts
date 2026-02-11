import * as vscode from "vscode";

/**
 * Convierte HSL a RGB
 * @param h Hue 0-360
 * @param s Saturation 0-100
 * @param l Lightness 0-100
 */
function hslToRgb(h: number, s: number, l: number) {
  s /= 100;
  l /= 100;

  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) =>
    l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));

  return {
    r: Math.round(f(0) * 255),
    g: Math.round(f(8) * 255),
    b: Math.round(f(4) * 255),
  };
}

export function activate(context: vscode.ExtensionContext) {
  console.log("HSL Token Preview activated");

  const colorProvider = vscode.languages.registerColorProvider(
    ["css", "scss", "postcss"],
    {
      provideDocumentColors(
        document: vscode.TextDocument,
      ): vscode.ProviderResult<vscode.ColorInformation[]> {
        const text = document.getText();
        const colors: vscode.ColorInformation[] = [];

        // Regex para capturar tokens HSL: --nombre: 210 40% 98%;
        const regex = /(--[\w-]+)\s*:\s*(\d+)\s+(\d+)%\s+(\d+)%/g;
        let match;

        while ((match = regex.exec(text)) !== null) {
          const h = parseInt(match[2]);
          const s = parseInt(match[3]);
          const l = parseInt(match[4]);

          const rgb = hslToRgb(h, s, l);

          // Solo el valor H S% L% (posición exacta)
          const valueStartIndex = match.index + match[0].indexOf(match[2]);
          const valueEndIndex =
            match.index + match[0].lastIndexOf(match[4]) + match[4].length;
          const range = new vscode.Range(
            document.positionAt(valueStartIndex),
            document.positionAt(valueEndIndex),
          );

          const colorInfo = new vscode.ColorInformation(
            range,
            new vscode.Color(rgb.r / 255, rgb.g / 255, rgb.b / 255, 1),
          );

          // Mostramos el cuadrito al lado derecho del HSL
          (colorInfo as any).colorDecorations = { position: "after" };

          colors.push(colorInfo);
        }

        return colors;
      },

      provideColorPresentations(
        color: vscode.Color,
        context: { document: vscode.TextDocument; range: vscode.Range },
      ): vscode.ProviderResult<vscode.ColorPresentation[]> {
        const r = Math.round(color.red * 255);
        const g = Math.round(color.green * 255);
        const b = Math.round(color.blue * 255);

        // Convertimos RGB a HSL
        const rP = r / 255;
        const gP = g / 255;
        const bP = b / 255;

        const max = Math.max(rP, gP, bP);
        const min = Math.min(rP, gP, bP);
        let h = 0,
          s = 0,
          l = (max + min) / 2;

        const d = max - min;
        if (d !== 0) {
          s = d / (1 - Math.abs(2 * l - 1));
          switch (max) {
            case rP:
              h = (60 * ((gP - bP) / d) + 360) % 360;
              break;
            case gP:
              h = (60 * ((bP - rP) / d) + 120) % 360;
              break;
            case bP:
              h = (60 * ((rP - gP) / d) + 240) % 360;
              break;
          }
        }

        s = +(s * 100).toFixed(0);
        l = +(l * 100).toFixed(0);
        h = +h.toFixed(0);

        return [
          {
            label: `${h} ${s}% ${l}%`,
          },
        ];
      },
    },
  );

  context.subscriptions.push(colorProvider);
}

export function deactivate() {
  console.log("HSL Token Preview deactivated");
}
