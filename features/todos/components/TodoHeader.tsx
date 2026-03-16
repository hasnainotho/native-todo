import { Ionicons } from '@expo/vector-icons';
import { Image, TouchableOpacity, View } from 'react-native';
import { styles } from '../styles';

type TodoHeaderProps = {
  onMenuPress: () => void;
  onProfilePress: () => void;
};

export function TodoHeader({
  onMenuPress,
  onProfilePress,
}: TodoHeaderProps) {
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onMenuPress}>
        <Ionicons name="menu" size={24} color="#333" />
      </TouchableOpacity>
      <TouchableOpacity onPress={onProfilePress}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/150?img=38' }}
          style={styles.avatar}
        />
      </TouchableOpacity>
    </View>
  );
}
