import { StyleSheet } from "react-native";
import common_modal_styles from "./modal";

const defaultBackgroundColor = "#160438";
const defaultBorderColor = "#ffffff";
export const darkModePlaceholderTextColor = "#ffffff5e";

export const dark_modal_styles = StyleSheet.create({
  container: {
    ...common_modal_styles.container,
    backgroundColor: defaultBackgroundColor,
    borderColor: defaultBorderColor,
  },
  input: {
    ...common_modal_styles.input,
    //borderColor: "#ffffff",
    color: "#d1f3bc",

    //backgroundColor: "black",
    
  },
  label: {
    ...common_modal_styles.label,
    color: "#d1f3bc",
    fontWeight: "bold",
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
    color: "white",
  },
  inputError: {
    ...common_modal_styles.inputError,
  },
});

