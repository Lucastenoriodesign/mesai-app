#!/bin/zsh
# Compila o Mesaí e abre no Simulador iOS (iPhone).
# Uso: ./mesai/native/scripts/simulador-ios.sh           (compila, instala e abre)
#      ./mesai/native/scripts/simulador-ios.sh print     (só tira print da tela do simulador)
set -e
export DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer
RAIZ="$(cd "$(dirname "$0")/../../.." && pwd)"
NATIVE="$RAIZ/mesai/native"
BUILD="$NATIVE/ios/build"
APP="$BUILD/Build/Products/Debug-iphonesimulator/App.app"
NOME="Mesai iPhone"
ID_APP="com.mesaiapp.app"
PRINT="$RAIZ/mesai/native/ios/print-simulador.png"

if [ "$1" = "print" ]; then
  xcrun simctl io "$NOME" screenshot "$PRINT" && echo "Print salvo em $PRINT"
  exit 0
fi

# Cria o iPhone do simulador uma vez só
if ! xcrun simctl list devices | grep -q "$NOME"; then
  RUNTIME=$(xcrun simctl list runtimes | grep -o 'com.apple.CoreSimulator.SimRuntime.iOS-[0-9-]*' | tail -1)
  MODELO=$(xcrun simctl list devicetypes | grep -o 'com.apple.CoreSimulator.SimDeviceType.iPhone-1[6-9][^)]*' | grep -v -i 'plus\|max\|pro\|e$' | tail -1)
  [ -z "$MODELO" ] && MODELO=$(xcrun simctl list devicetypes | grep -o 'com.apple.CoreSimulator.SimDeviceType.iPhone[^)]*' | tail -1)
  xcrun simctl create "$NOME" "$MODELO" "$RUNTIME"
fi

# Copia o app web (mesai/v2) para o projeto nativo e compila
cd "$NATIVE" && npm run sync >/dev/null
# Modo ao vivo: o app do simulador carrega o servidor local (./mesai/dev/ao-vivo.sh) e recarrega sozinho a cada arquivo salvo.
# Só altera a cópia de desenvolvimento em ios/App/App; o próximo "npm run sync" normal volta ao app empacotado.
if [ "$1" = "aovivo" ]; then
  python3 - "$NATIVE/ios/App/App/capacitor.config.json" <<'PY'
import json,sys
p=sys.argv[1];c=json.load(open(p))
c["server"]={"url":"http://localhost:8124","cleartext":True}
json.dump(c,open(p,"w"),indent=1)
PY
  echo "Modo ao vivo ligado no simulador (precisa do ./mesai/dev/ao-vivo.sh rodando)."
fi
cd "$NATIVE/ios/App"
xcodebuild -project App.xcodeproj -scheme App -configuration Debug -sdk iphonesimulator \
  -destination "platform=iOS Simulator,name=$NOME" -derivedDataPath "$BUILD" \
  CODE_SIGNING_ALLOWED=NO build 2>&1 | grep -E "error:|BUILD (SUCCEEDED|FAILED)"

xcrun simctl boot "$NOME" 2>/dev/null || true
open -a Simulator 2>/dev/null || open "$DEVELOPER_DIR/Applications/Simulator.app" 2>/dev/null || true
xcrun simctl install "$NOME" "$APP"
xcrun simctl terminate "$NOME" "$ID_APP" 2>/dev/null || true
xcrun simctl launch "$NOME" "$ID_APP"
echo "Mesaí aberto no simulador ($NOME)."
