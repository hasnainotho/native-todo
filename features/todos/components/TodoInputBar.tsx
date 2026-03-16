import { Ionicons } from '@expo/vector-icons';
import {
    KeyboardAvoidingView,
    TextInput,
    TouchableOpacity,
} from 'react-native';
import { styles } from '../styles';

type TodoInputBarProps = {
  value: string;
  onChangeText: (text: string) => void;
  onAdd: () => void;
};

export function TodoInputBar({
  value,
  onChangeText,
  onAdd,
}: TodoInputBarProps) {
  return (
    <KeyboardAvoidingView
      style={styles.footer}
      behavior="padding"
      keyboardVerticalOffset={20}
    >
      <TextInput
        placeholder="Add new task..."
        style={styles.taskInput}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onAdd}
      />
      <TouchableOpacity style={styles.addButton} onPress={onAdd}>
        <Ionicons name="add" size={34} color="#333" />
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}
