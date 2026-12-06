import AntDesign from "@expo/vector-icons/AntDesign";
import {
  Button,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
interface ChangingStateProps {
  adding: boolean; // The state value passed down
  onChangeAddingStatus?: (newValue: boolean) => void; // The callback function to update parent state
}

export default function Header({
  adding,
  onChangeAddingStatus,
}: ChangingStateProps) {
  const colorScheme = useColorScheme(); // 'light' or 'dark'
  const isDarkMode = colorScheme === "dark";
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Meal Planner</Text>
      {!adding && (
        <Pressable>
          <TouchableOpacity onPress={() => onChangeAddingStatus?.(true)}>
            <AntDesign
              size={16}
              name="plus-circle"
              style={styles.title}
              color={isDarkMode ? "#cecece" : "#121212"}
            />
          </TouchableOpacity>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 40,
    padding: 8,
    backgroundColor: "#c2dbf5",
    justifyContent: "space-between",
    flexDirection: "row",
    fontWeight: "bold",
    fontSize: 24,
  },
  title: {
    textAlign: "left",
    fontWeight: "bold",
  },
  button: {
    paddingVertical: 5,
    paddingHorizontal: 15,

    backgroundColor: "#c7d5f0",
    borderRadius: 8,
  },
});
