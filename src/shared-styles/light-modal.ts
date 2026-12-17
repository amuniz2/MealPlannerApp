import { StyleSheet } from "react-native";
import common_modal_styles from "./modal";

const defaultBackgroundColor = "#160438";
const defaultInputBackgroundColor = "#ffffff";
const defaultBorderColor = "#d1d5db";
export const lightModeTextColor = "#111827";
export const lightModePlaceholderTextColor = "#6B7280";


export const light_modal_styles = StyleSheet.create({
  container: {
    ...common_modal_styles.container,
  },
  input: {
    ...common_modal_styles.input,
    borderColor: defaultBorderColor,
    color: lightModeTextColor,
    backgroundColor: defaultInputBackgroundColor,
  },
  label: {
    ...common_modal_styles.label,
    color: lightModeTextColor
  },
  description: {
    ...common_modal_styles.description,
    color: lightModeTextColor
  },
  buttonBarContainer: {
    ...common_modal_styles.buttonBarContainer,
    backgroundColor: "#d1d5db"
  },
  buttonBar: {
    ...common_modal_styles.buttonBar,
  },
  button: {
    ...common_modal_styles.button,
  },
  buttonText: {
    ...common_modal_styles.buttonText,
    color: "#121212"
  },
  inputError: {
    ...common_modal_styles.inputError,
  },
});

