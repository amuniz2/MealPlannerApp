import { StyleSheet } from "react-native";
import { light_modal_styles } from "./light-modal";
import common_modal_styles from "./modal";

const defaultBackgroundColor = "#160438";
const defaultBorderColor = "#ffffff";
const darkModePlaceholderTextColor = "#d3d3d3";

const dark_modal_styles = StyleSheet.create({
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
  buttonBarContainer: {
    ...common_modal_styles.buttonBarContainer
  },
  buttonBar: {
    ...common_modal_styles.buttonBar,
  },
  button: {
    ...common_modal_styles.button,
  },
  buttonText: {
    ...common_modal_styles.buttonText,
    color: "#cecece",
  },
  inputError: {
    ...common_modal_styles.inputError,
  },
});

export { dark_modal_styles, light_modal_styles, darkModePlaceholderTextColor };