import { StyleSheet } from "react-native";

const common_modal_styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignContent: "space-between",
    borderWidth: 2,
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderRadius: 8,
    fontSize: 14,
    paddingLeft: 10,
    margin: 10,
  },
  label: {
    textAlign: "left",
    fontSize: 14,
    paddingLeft: 10,
    fontWeight: "bold"

  },
  description: {
    textAlign: "left",
    margin: 10,
    fontSize: 14,
    fontWeight: "600",
  },
  buttonBar: {
    flex: .1,
    flexDirection: "row",
    alignItems: "center", // Centers buttons vertically in the row

    // Spacing
    paddingHorizontal: 10,
    gap: 12, // Modern way to add spacin
    borderTopColor: "#708abb",
    borderTopWidth: 2,
  },
  button: {
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 8,
    fontWeight: "bold"
    //backgroundColor: "#a0000000",
  },
  buttonText: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    fontWeight: "bold",
  },
  inputError: {
    borderColor: "#ff4d4d",
  },
});

export default common_modal_styles;
