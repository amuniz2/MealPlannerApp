import { StyleSheet } from "react-native";
import common_modal_styles from "./modal";

export const lightModePlaceholderTextColor = "#877f48";

export const light_modal_styles = StyleSheet.create({
  container: {
    ...common_modal_styles.container,
  },
  input: {
    ...common_modal_styles.input,
    borderColor: "white",
    color: "white",
    backgroundColor: "black",
  },
  label: {
    ...common_modal_styles.label,
  },
  description: {
    ...common_modal_styles.description,
  },
  buttonBar: {
    ...common_modal_styles.buttonBar,
  },
  button: {
    ...common_modal_styles.button,
  },
  buttonText: {
    ...common_modal_styles.buttonText,
  },
  inputError: {
    ...common_modal_styles.inputError,
  },
});

