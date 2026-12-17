import { dark_modal_styles } from "@/shared-styles/dark-modal";
import { light_modal_styles } from "@/shared-styles/light-modal";
import { Pressable, Text, TouchableOpacity, View } from "react-native";

interface ModalButtonProps {
  inDarkMode: boolean;
  save: () => void;
  cancel: () => void;
}

export default function ModalButtonBar(props: ModalButtonProps) {
  const modalStyle = props.inDarkMode ? dark_modal_styles : light_modal_styles;

  return (
    <View style={modalStyle.buttonBarContainer}>
      <Pressable style={modalStyle.buttonBar}>
        <TouchableOpacity style={modalStyle.button} onPress={props.save}>
          <Text style={modalStyle.buttonText}>Save</Text>
        </TouchableOpacity>

        <TouchableOpacity style={modalStyle.button} onPress={props.cancel}>
          <Text style={modalStyle.buttonText}>Cancel</Text>
        </TouchableOpacity>
      </Pressable>
    </View>
  );
}
