import { Ionicons } from '@expo/vector-icons';
import { Checkbox } from 'expo-checkbox';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles';
import type { Todo } from '../types';

type TodoItemProps = {
  item: Todo;
  onToggle: (id: number, newValue: boolean) => void;
  onDelete: (id: number) => void;
};

export function TodoItem({
  item,
  onToggle,
  onDelete,
}: TodoItemProps) {
  return (
    <View style={styles.todoContainer}>
      <View style={styles.todoInfoContainer}>
        <Checkbox
          value={item.completed}
          onValueChange={(newValue) => onToggle(item.id, newValue)}
          color={item.completed ? '#4630EB' : undefined}
        />
        <Text
          style={[
            styles.todoText,
            item.completed && styles.todoTextCompleted,
          ]}
        >
          {item.title}
        </Text>
      </View>
      <TouchableOpacity
        onPress={() => onDelete(item.id)}
        style={styles.deleteButton}
      >
        <Ionicons name="trash" size={24} color="#c71919" />
      </TouchableOpacity>
    </View>
  );
}
