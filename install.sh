#!/usr/bin/env bash
set -euo pipefail

# ============================================================
# install.sh - Personalización automática del SO (paso a paso)
# ============================================================
# Agrega aquí nuevos pasos como acciones (case) para:
# - instalar paquetes
# - copiar/ubicar archivos de configuración
# - aplicar ajustes del sistema
# ============================================================

DRY_RUN=0
ASSUME_YES=0

# Apps innecesarias a eliminar (personaliza esta lista según la imagen/base)
APPS_REMOVE=(
  libreoffice*
  thunderbird
  deluge
  hexchat
  quodlibet
  exfalso
  mplayer
  smplayer
  parole
  meteo-qt
  xsane
  orca                 # lector de pantalla / audio descriptivo
)

usage() {
  cat <<'EOF'
Uso: ./install.sh <accion> [opciones]

Acciones:
  remove-apps        Elimina apps innecesarias (paso 1)
  remove-orca        Detiene y elimina el audio descriptivo (Orca)
  install-packages   Instala paquetes necesarios (pendiente de configurar)
  place-files        Copia/ubica archivos de configuración (pendiente de configurar)
  help               Muestra esta ayuda

Opciones:
  --dry-run          Simula los cambios (no elimina/instala nada)
  --yes              No pedir confirmación
  -h, --help         Muestra esta ayuda

Ejemplos:
  ./install.sh remove-apps --dry-run
  ./install.sh remove-apps --yes
  ./install.sh remove-orca --yes
EOF
}

log() {
  printf '[install.sh] %s\n' "$*"
}

confirm() {
  if [[ "$ASSUME_YES" -eq 1 ]]; then
    return 0
  fi
  local answer
  read -r -p "¿Continuar? [s/N]: " answer
  [[ "$answer" == "s" || "$answer" == "S" ]]
}

require_apt() {
  if ! command -v apt-get >/dev/null 2>&1; then
    echo "Error: este script requiere apt-get (Debian/Ubuntu y derivados)." >&2
    exit 1
  fi
}

apt_get() {
  local cmd=(apt-get)
  if [[ "$DRY_RUN" -eq 1 ]]; then
    cmd+=(-s)
  fi
  sudo "${cmd[@]}" "$@"
}

remove_apps() {
  require_apt

  log "Paso: eliminación de apps innecesarias"
  echo
  echo "Paquetes/patrones a eliminar (purge = también borra configuraciones):"
  printf '  - %s\n' "${APPS_REMOVE[@]}"
  echo
  echo "También se ejecutará: autoremove --purge (dependencias huérfanas)."
  if [[ "$DRY_RUN" -eq 1 ]]; then
    echo "Modo: SIMULACIÓN (--dry-run). No se realizarán cambios."
  else
    echo "Modo: REAL. Se aplicarán cambios al sistema."
  fi
  echo
  echo "Revisa la lista antes de confirmar (los comodines como 'libreoffice*' pueden coincidir con varios paquetes)."

  if ! confirm; then
    log "Operación cancelada."
    return 0
  fi

  # Detener el audio descriptivo (Orca) antes de eliminar el paquete.
  if [[ "$DRY_RUN" -eq 1 ]]; then
    log "SIMULACIÓN: se ejecutaría 'pkill orca' antes de purgar."
  else
    pkill orca 2>/dev/null || true
  fi

  apt_get purge -y "${APPS_REMOVE[@]}"
  apt_get autoremove --purge -y

  log "Paso 'remove-apps' finalizado."
}

remove_orca() {
  require_apt

  log "Paso: eliminación del audio descriptivo (Orca)"
  echo
  echo "Equivalente manual en una terminal:"
  echo "  1) pkill orca                 # detiene el audio descriptivo en sesión"
  echo "  2) su -                       # ingresa la contraseña para cambiar a root"
  echo "  3) apt remove orca            # remueve el paquete por completo"
  echo
  echo "Este script hace lo mismo con 'pkill orca' y 'sudo apt-get remove -y orca'"
  echo "(sudo solicita la contraseña en lugar de abrir un shell interactivo con 'su -')."
  if [[ "$DRY_RUN" -eq 1 ]]; then
    echo "Modo: SIMULACIÓN (--dry-run). No se realizarán cambios."
  else
    echo "Modo: REAL. Se aplicarán cambios al sistema."
  fi
  echo

  if ! confirm; then
    log "Operación cancelada."
    return 0
  fi

  if [[ "$DRY_RUN" -eq 1 ]]; then
    log "SIMULACIÓN: se ejecutaría 'pkill orca'."
    apt_get remove -y orca
  else
    pkill orca 2>/dev/null || true
    log "Audio descriptivo detenido ('pkill orca')."
    apt_get remove -y orca
  fi

  log "Paso 'remove-orca' finalizado."
}

install_packages() {
  # TODO: definir lista de paquetes a instalar para el ecosistema acuático.
  # Ejemplo futuro:
  #   require_apt
  #   apt_get update
  #   apt_get install -y <paquetes>
  log "Paso 'install-packages' pendiente de configurar."
  log "Edita install.sh y define los paquetes a instalar en este paso."
}

place_files() {
  # TODO: definir origen -> destino de archivos de configuración.
  # Ejemplo futuro:
  #   sudo install -D -m 644 config/mi_servicio.conf /etc/mi_servicio.conf
  log "Paso 'place-files' pendiente de configurar."
  log "Edita install.sh y define la ubicación de archivos en este paso."
}

ACTION="${1:-help}"
shift || true

while [[ $# -gt 0 ]]; do
  case "$1" in
    --dry-run)
      DRY_RUN=1
      ;;
    --yes)
      ASSUME_YES=1
      ;;
    -h|--help)
      ACTION="help"
      ;;
    *)
      echo "Opción no reconocida: $1" >&2
      usage
      exit 1
      ;;
  esac
  shift
done

case "$ACTION" in
  remove-apps)
    remove_apps
    ;;
  remove-orca)
    remove_orca
    ;;
  install-packages)
    install_packages
    ;;
  place-files)
    place_files
    ;;
  help|-h|--help)
    usage
    ;;
  *)
    echo "Acción no reconocida: $ACTION" >&2
    usage
    exit 1
    ;;
esac
