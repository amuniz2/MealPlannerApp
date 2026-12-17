import { StyleSheet } from "react-native";

const common_modal_styles = StyleSheet.create({
  container: {
    justifyContent: "space-between",
    alignItems: "stretch",
    borderWidth: 2,
    flex: 1,
  },
  scrollViewContainer: {
    justifyContent: "space-between",
    alignItems: "stretch",
  },
  scrollView: {
    //flex: 10,

    flex: 10,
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
    fontWeight: "bold",
  },
  description: {
    textAlign: "left",
    margin: 10,
    fontSize: 14,
    fontWeight: "600",
  },
  buttonBarContainer: {
    //flex: 1,
    borderTopColor: "#708abb",
    borderTopWidth: 2,
  },
  buttonBar: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "flex-end",

    // Spacing
    columnGap: 12, // Modern way to add spacing
  },
  button: {
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 8,
    fontWeight: "bold",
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
