import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  FlatList
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../context/AuthContext';

const ProgressScreen = () => {
  const { user } = useAuth();
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  // Load todos from storage on component mount
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const todosData = await AsyncStorage.getItem(`todos_${user.id}`);
      if (todosData) {
        setTodos(JSON.parse(todosData));
      }
    } catch (error) {
      console.error('Error loading todos:', error);
    }
  };

  const saveTodos = async (newTodos) => {
    try {
      await AsyncStorage.setItem(`todos_${user.id}`, JSON.stringify(newTodos));
    } catch (error) {
      console.error('Error saving todos:', error);
    }
  };

  const addTodo = () => {
    if (newTodo.trim()) {
      const todo = {
        id: Date.now().toString(),
        text: newTodo.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      };
      const newTodos = [...todos, todo];
      setTodos(newTodos);
      saveTodos(newTodos);
      setNewTodo('');
    }
  };

  const toggleTodo = (id) => {
    const newTodos = todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(newTodos);
    saveTodos(newTodos);
  };

  const deleteTodo = (id) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const newTodos = todos.filter(todo => todo.id !== id);
            setTodos(newTodos);
            saveTodos(newTodos);
          }
        }
      ]
    );
  };

  const startEditing = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const saveEdit = () => {
    if (editingText.trim()) {
      const newTodos = todos.map(todo =>
        todo.id === editingId ? { ...todo, text: editingText.trim() } : todo
      );
      setTodos(newTodos);
      saveTodos(newTodos);
    }
    setEditingId(null);
    setEditingText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  const completedCount = todos.filter(todo => todo.completed).length;
  const totalCount = todos.length;

  const renderTodo = ({ item }) => (
    <View style={styles.todoItem}>
      <TouchableOpacity
        style={styles.checkbox}
        onPress={() => toggleTodo(item.id)}
      >
        <Text style={styles.checkboxText}>
          {item.completed ? '✓' : '○'}
        </Text>
      </TouchableOpacity>
      
      {editingId === item.id ? (
        <View style={styles.editContainer}>
          <TextInput
            style={styles.editInput}
            value={editingText}
            onChangeText={setEditingText}
            autoFocus
            onSubmitEditing={saveEdit}
            onBlur={saveEdit}
          />
          <TouchableOpacity onPress={saveEdit} style={styles.saveButton}>
            <Text style={styles.saveButtonText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={cancelEdit} style={styles.cancelButton}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.todoContent}>
          <Text
            style={[
              styles.todoText,
              item.completed && styles.completedText
            ]}
          >
            {item.text}
          </Text>
          <View style={styles.todoActions}>
            <TouchableOpacity
              onPress={() => startEditing(item.id, item.text)}
              style={styles.actionButton}
            >
              <Text style={styles.actionButtonText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => deleteTodo(item.id)}
              style={styles.actionButton}
            >
              <Text style={[styles.actionButtonText, styles.deleteButtonText]}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );

  return (
    <LinearGradient
      colors={['#0a192f', '#112240']}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>My Progress</Text>
          <Text style={styles.subtitle}>Track your learning journey</Text>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{completedCount}</Text>
            <Text style={styles.statLabel}>Tasks Completed</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{totalCount}</Text>
            <Text style={styles.statLabel}>Total Tasks</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0}%
            </Text>
            <Text style={styles.statLabel}>Progress</Text>
          </View>
        </View>

        <View style={styles.todoSection}>
          <Text style={styles.sectionTitle}>My Tasks</Text>
          
          <View style={styles.addTodoContainer}>
            <TextInput
              style={styles.addTodoInput}
              value={newTodo}
              onChangeText={setNewTodo}
              placeholder="Add a new task..."
              placeholderTextColor="#8892b0"
              onSubmitEditing={addTodo}
            />
            <TouchableOpacity style={styles.addButton} onPress={addTodo}>
              <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
          </View>

          {todos.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No tasks yet. Add one above!</Text>
            </View>
          ) : (
            <FlatList
              data={todos}
              renderItem={renderTodo}
              keyExtractor={item => item.id}
              style={styles.todoList}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 10,
    fontFamily: 'Arial',
  },
  subtitle: {
    fontSize: 16,
    color: '#8892b0',
    fontFamily: 'Arial',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  statCard: {
    backgroundColor: '#112240',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    minWidth: 80,
    borderWidth: 1,
    borderColor: '#233554',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#64ffda',
    fontFamily: 'Arial',
  },
  statLabel: {
    fontSize: 12,
    color: '#8892b0',
    textAlign: 'center',
    marginTop: 5,
    fontFamily: 'Arial',
  },
  todoSection: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
    fontFamily: 'Arial',
  },
  addTodoContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  addTodoInput: {
    flex: 1,
    backgroundColor: '#112240',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#ffffff',
    borderWidth: 1,
    borderColor: '#233554',
    marginRight: 10,
    fontFamily: 'Arial',
  },
  addButton: {
    backgroundColor: '#64ffda',
    borderRadius: 12,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#0a192f',
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
  todoList: {
    maxHeight: 400,
  },
  todoItem: {
    backgroundColor: '#112240',
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#233554',
  },
  checkbox: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#64ffda',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkboxText: {
    color: '#64ffda',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
  todoContent: {
    flex: 1,
  },
  todoText: {
    color: '#ffffff',
    fontSize: 16,
    fontFamily: 'Arial',
    marginBottom: 5,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#8892b0',
  },
  todoActions: {
    flexDirection: 'row',
  },
  actionButton: {
    marginRight: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  actionButtonText: {
    color: '#64ffda',
    fontSize: 14,
    fontFamily: 'Arial',
  },
  deleteButtonText: {
    color: '#ff6b6b',
  },
  editContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  editInput: {
    flex: 1,
    backgroundColor: '#0a192f',
    borderRadius: 8,
    padding: 8,
    fontSize: 16,
    color: '#ffffff',
    borderWidth: 1,
    borderColor: '#64ffda',
    marginRight: 8,
    fontFamily: 'Arial',
  },
  saveButton: {
    backgroundColor: '#64ffda',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 5,
  },
  saveButtonText: {
    color: '#0a192f',
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
  cancelButton: {
    backgroundColor: '#ff6b6b',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  cancelButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: 'Arial',
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    color: '#8892b0',
    fontSize: 16,
    fontFamily: 'Arial',
  },
});

export default ProgressScreen;
