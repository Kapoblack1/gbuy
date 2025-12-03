// src/config.js
import { Platform } from "react-native";

const PORT = 5000;
const LAN_IP = "192.168.254.60"; // ajuste se mudar seu IP
const EMULATOR_HOST = "10.0.2.2"; // localhost da máquina visto pelo emulador Android

export const BASE_URL =
  Platform.OS === "android"
    ? `http://${EMULATOR_HOST}:${PORT}`
    : `http://${LAN_IP}:${PORT}`;