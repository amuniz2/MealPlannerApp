import NewMeal from "@/app/new-meal";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";
import { DATA } from "@/mock-data/data";
import AntDesign from "@expo/vector-icons/AntDesign";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  ListRenderItem,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { MealItem } from "../components/functional-components/meal";
import Header from "../components/layout/header";
import EditMeal from "./edit-meal";

function HomeScreen() {
  const [nextId, setnextId] = useState<number>(0);
  const [addingMeal, setAddingMeal] = useState(false);
  const [mealUpdated, setMealUpdated] = useState(false);
  const [mealList, setMealList] = useState<MealItem[]>([]);
  const [mealDeleted, setMealDeleted] = useState(false);
  const colorScheme = useColorScheme(); // 'light' or 'dark'
  const isDarkMode = colorScheme === "dark";
  const onMealAdded = (newMeal: MealItem | undefined) => {
    // console.log("Handling closing of meal addition");
    if (newMeal) {
      newMeal.id = nextId;
      setnextId(nextId + 1);
      if (!mealList) {
        setMealList([newMeal]);
      } else {
        mealList.push(newMeal);
      }
    }
    setAddingMeal(false);
  };
  const onNewMealCancelled = () => setAddingMeal(false);
  const [updatingMeal, setUpdatingMeal] = useState<MealItem | null>(null);

  const updateMeal = (original: MealItem, updated: MealItem | null) => {
    if (updated) {
      const newMealList = mealList.map((m) =>
        m.id == original.id ? updated : m,
      );
      // console.log(newMealList);
      setMealList(newMealList);
      setMealUpdated(true);
    }
    setUpdatingMeal(null);
  };

  useEffect(() => {
    const useMockedData = true;
    let loadedData: MealItem[] = [];
    const getData = async () => {
      try {
        if (useMockedData) {
          loadedData = DATA;
        } else {
          const value = await AsyncStorage.getItem("meal-planner.meals");
          if (value !== null) {
            // value previously stored
            loadedData = JSON.parse(value);
          }
        }
        setMealList(loadedData);
      } catch (e) {
        // error reading value
        console.log("Error encountered trying to load data:");
        console.log(e);
      }
    };
    getData();
  }, []);

  useEffect(() => {
    const updateData = async () => {
      try {
        if (mealList) {
          await AsyncStorage.setItem(
            "meal-planner.meals",
            JSON.stringify(mealList),
          );
        }
      } catch (e) {
        // error reading value
        console.log("Error encountered trying to save data:");
        console.log(e);
      }
    };

    if (mealList) {
      updateData();
    }
  }, [mealList, addingMeal, mealDeleted, mealUpdated]);

  const itemBackgroundColor = (isDarkMode: boolean, index: number): string =>
    isDarkMode ? "#1C1C1E" : "#c7d5f0";

  const Separator = () => (
    <View
      style={isDarkMode ? styles.lightMealSeparator : styles.darkMealSeparator}
    />
  );

  const renderItem: ListRenderItem<MealItem> = ({ item, index }) => {
    const findIndexOfItem = (mealItem: MealItem) => {
      return mealList?.findIndex((x) => x.id === mealItem.id);
    };

    const confirmThenDeleteMeal = (item: MealItem) => {
      const deleteMeal = (item: MealItem) => {
        const i: number | undefined = findIndexOfItem(item);
        if (mealList && i && i >= 0) {
          mealList.splice(i, 1);
        }
      };

      const confirmDeletion = () => {
        if (mealDeleted) {
          // reset value
          setMealDeleted(false);
        }
        Alert.alert(
          "Delete Meal",
          `Are you sure you want to delete ${item.name}?`,
          [
            {
              text: "Cancel",
              onPress: () => console.log("Cancel Pressed"),
              style: "cancel", // Applies distinct native appearance on iOS
            },
            {
              text: "Delete",
              onPress: () => {
                // console.log("Delete Confirmed");
                deleteMeal(item);
                setMealDeleted(true);
              },
              style: "destructive",
            },
          ],
        );
        const x = new Date();
      };
      confirmDeletion();
    };
    const itemColor = itemBackgroundColor(isDarkMode, index);
    const itemContentColor = isDarkMode ? "#ffffff" : "#121212";
    const iconSize = 16;

    const unschedule = (meal: MealItem) => {
      updateMeal(meal, { ...meal, next_scheduled: undefined });
    };

    return (
      <View style={[styles.item, { backgroundColor: itemColor }]}>
        <Text style={[styles.mealTitle, { color: itemContentColor }]}>
          {item.name}
        </Text>
        <Text style={[styles.description, { color: itemContentColor }]}>
          {item.description}
        </Text>
        {item.recipe_url && (
          <Text style={[styles.content, { color: itemContentColor }]}>
            Recipe: {item.recipe_url}
          </Text>
        )}
        {item.last_prepared && (
          <Text style={[styles.content, { color: itemContentColor }]}>
            Date Last Prepared:{" "}
            {new Date(item.last_prepared).toLocaleDateString()}
          </Text>
        )}
        {item.next_scheduled && (
          <View style={styles.editableRow}>
            <Text style={[styles.content, { color: itemContentColor }]}>
              Scheduled For:{" "}
              {new Date(item.next_scheduled).toLocaleDateString()}
            </Text>
            <Pressable>
              <TouchableOpacity
                style={styles.button}
                onPress={() => unschedule(item)}
              >
                <AntDesign
                  name="clear"
                  size={iconSize}
                  color={isDarkMode ? "#cecece" : "#121212"}
                />
              </TouchableOpacity>
            </Pressable>
          </View>
        )}
        <Pressable style={styles.buttonBar}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setUpdatingMeal(item)}
          >
            {/*<Text style={styles.buttonText}>Edit</Text> */}
            <AntDesign
              name="edit"
              size={iconSize}
              color={isDarkMode ? "#cecece" : "#121212"}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => confirmThenDeleteMeal(item)}
          >
            <AntDesign name="delete" size={iconSize} color="black" />
            {/*<Text style={styles.buttonText}>Delete</Text>*/}
          </TouchableOpacity>
        </Pressable>
      </View>
    );
  };
  return (
    <SafeAreaProvider>
      <View
        style={{ flex: 1, backgroundColor: isDarkMode ? "#121212" : "#ffffff" }}
      >
        <SafeAreaView style={styles.container}>
          <Header
            adding={addingMeal}
            onChangeAddingStatus={setAddingMeal}
          ></Header>
          {!addingMeal && !updatingMeal && (
            <FlatList
              data={mealList ? [...mealList] : []}
              renderItem={renderItem}
              keyExtractor={(item) => String(item.id)}
              ItemSeparatorComponent={Separator}
            />
          )}
          {addingMeal && (
            <NewMeal
              onNewMealCancelled={onNewMealCancelled}
              onNewMealClosed={onMealAdded}
            ></NewMeal>
          )}
          {updatingMeal && (
            <EditMeal
              mealItem={updatingMeal}
              onSaveUpdate={updateMeal}
            ></EditMeal>
          )}
        </SafeAreaView>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: "center",
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  footer: {
    height: 60,
    backgroundColor: "#c2dbf5",
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: {
    color: "#fff",
    fontWeight: "bold",
  },
  mealTitle: {
    textAlign: "left",
    fontSize: 16,
    fontWeight: "bold",
  },
  content: {
    textAlign: "left",
    fontSize: 14,
    fontWeight: "600",
    paddingLeft: 10,
  },
  description: {
    textAlign: "left",
    margin: 10,
    fontSize: 14,
    fontWeight: "600",
  },
  item: {
    padding: 10,
    borderWidth: 4,
    borderStyle: "solid",
    borderColor: "#a5272700",
  },
  buttonBar: {
    flexDirection: "row",
    alignItems: "center", // Centers buttons vertically in the row

    // Spacing
    padding: 10,
    columnGap: 12, // Modern way to add spacing
  },
  button: {
    paddingVertical: 5,
    paddingHorizontal: 15,

    backgroundColor: "#c7d5f0",
    borderRadius: 8,
  },
  buttonText: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    fontWeight: "bold",
    color: "#121212",
  },
  darkMealSeparator: {
    borderWidth: 1,
    borderColor: "#121212",
  },
  lightMealSeparator: {
    borderWidth: 1,
    borderColor: "#FEFEFE",
  },
  editableRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
});

export default HomeScreen;
