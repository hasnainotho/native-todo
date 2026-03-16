import { Ionicons } from '@expo/vector-icons';
import { TextInput, View } from 'react-native';
import { styles } from '../styles';

type TodoSearchBarProps = {
  value: string;
  onChangeText: (text: string) => void;
};

export function TodoSearchBar({
  value,
  onChangeText,
}: TodoSearchBarProps) {
  return (
    <View style={styles.searchBar}>
      <Ionicons name="search" size={24} color="#333" />
      <TextInput
        placeholder="Search..."
        style={styles.searchInput}
        clearButtonMode="always"
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
}
