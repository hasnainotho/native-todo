import { TodoHeader } from '@/features/todos/components/TodoHeader';
import { TodoInputBar } from '@/features/todos/components/TodoInputBar';
import { TodoItem } from '@/features/todos/components/TodoItem';
import { TodoSearchBar } from '@/features/todos/components/TodoSearchBar';
import { useTodos } from '@/features/todos/hooks/useTodos';
import { styles } from '@/features/todos/styles';
import { FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
  const {
    newTodoText,
    setNewTodoText,
    searchQuery,
    setSearchQuery,
    visibleTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
  } = useTodos();

  return (
    <SafeAreaView style={styles.container}>
      <TodoHeader
        onMenuPress={() => alert('Clicked!')}
        onProfilePress={() => alert('Clicked!')}
      />

      <TodoSearchBar value={searchQuery} onChangeText={setSearchQuery} />

      <FlatList
        data={visibleTodos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TodoItem
            item={item}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        )}
      />

      <TodoInputBar
        value={newTodoText}
        onChangeText={setNewTodoText}
        onAdd={() => addTodo(newTodoText)}
      />
    </SafeAreaView>
  );
}
