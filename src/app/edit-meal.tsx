import DateInput from "@/components/functional-components/date-input";
import { MealItem } from "@/components/functional-components/meal";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import {
  dark_modal_styles,
  darkModePlaceholderTextColor,
} from "./shared-styles/dark-modal";
import {
  light_modal_styles,
  lightModePlaceholderTextColor,
} from "./shared-styles/light-modal";
import common_modal_styles from "./shared-styles/modal";

interface EditMealProps {
  mealItem: MealItem;
  onSaveUpdate: (originalMeal: MealItem, updatedMeal: MealItem | null) => void;
}

function EditMeal(props: EditMealProps) {
  const { id, name, description, recipe_url, last_prepared, next_scheduled } =
    props.mealItem;

  const [newName, setNewName] = useState(name);
  const [newDescription, setNewDescription] = useState(description);
  const [newLastPrepared, setNewLastPrepared] = useState<Date | undefined>(
    last_prepared,
  );
  const [newScheduledDate, setNewScheduledDate] = useState<Date | undefined>(
    next_scheduled,
  );
  const [newRecipeUrl, setNewRecipeUrl] = useState(recipe_url);
  const scheduledDateChange = (newDate: Date) => {
    setNewScheduledDate(newDate);
  };

  const lastPreparedDateChange = (newDate: Date) => {
    setNewLastPrepared(newDate);
  };

  const colorScheme = useColorScheme(); // 'light' or 'dark'
  const isDarkMode = colorScheme === "dark";
  const modalStyle = isDarkMode ? dark_modal_styles : light_modal_styles;
  const placeHolderTextColor = isDarkMode
    ? darkModePlaceholderTextColor
    : lightModePlaceholderTextColor;
  return (
    <View style={modalStyle.container}>
      <ScrollView style={modalStyle.container}>
        <Text style={modalStyle.label}>Name:</Text>
        <TextInput
          placeholderTextColor={placeHolderTextColor}
          style={modalStyle.input}
          placeholder="Meal Name"
          multiline={true}
          value={name}
          onChangeText={(newText) => setNewName(newText)}
        ></TextInput>

        <Text style={modalStyle.label}>Description:</Text>
        <TextInput
          style={modalStyle.input}
          placeholderTextColor={placeHolderTextColor}
          placeholder="Description of meal"
          value={newDescription ?? description}
          multiline={true}
          onChangeText={(newText) => setNewDescription(newText)}
        ></TextInput>

        <Text style={modalStyle.label}>
          Last Prepared:
          {newLastPrepared
            ? new Date(newLastPrepared).toLocaleDateString()
            : ""}
        </Text>
        <DateInput
          dateValue={last_prepared ?? new Date()}
          setDateValue={lastPreparedDateChange}
        ></DateInput>

        <Text style={modalStyle.label}>
          Scheduled:
          {newScheduledDate == undefined
            ? " "
            : new Date(newScheduledDate).toLocaleDateString()}
        </Text>
        <DateInput
          dateValue={next_scheduled ?? new Date()}
          setDateValue={scheduledDateChange}
        />

        <Text style={modalStyle.label}>Link to recipe:</Text>
        <TextInput
          style={modalStyle.input}
          placeholderTextColor={placeHolderTextColor}
          placeholder="Link to Recipe"
          value={recipe_url ?? ""}
          onChangeText={(newText) => setNewRecipeUrl(newText)}
        ></TextInput>
      </ScrollView>
      <Pressable style={modalStyle.buttonBar}>
        <TouchableOpacity
          style={modalStyle.button}
          onPress={() =>
            props.onSaveUpdate(props.mealItem, {
              id: props.mealItem.id,
              name: newName,
              description: newDescription,
              recipe_url: newRecipeUrl,
              last_prepared: newLastPrepared,
              next_scheduled: newScheduledDate,
            })
          }
        >
          <Text style={modalStyle.buttonText}>Save</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={common_modal_styles.button}
          onPress={() => props.onSaveUpdate(props.mealItem, null)}
        >
          <Text style={modalStyle.buttonText}>Cancel</Text>
        </TouchableOpacity>
      </Pressable>
    </View>
  );
}

export default EditMeal;
