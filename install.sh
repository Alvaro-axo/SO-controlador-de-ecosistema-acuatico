#!/usr/bin/env bash

#Elimiacion de apps innecesarias

sudo apt purge \
  libreoffice* \
  thunderbird \
  deluge \
  hexchat \
  quodlibet \
  exfalso \
  mplayer \
  smplayer \
  parole \
  meteo-qt \
  xsane

sudo apt -s autoremove --purge
