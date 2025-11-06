import React, { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export default function App() {
  const [task, setTask] = useState('');
  const [date, setDate] = useState('');
  const [events, setEvents] = useState([]);

  const addEvent = () => {
    if (task.trim().length === 0 || date.trim().length === 0) return;

    const newEvent = { task, date };
    setEvents([...events, newEvent]);
    setTask('');
    setDate('');
  };

  return (
    <View style={styles.container}>

      <View style={styles.headerBox}>
        <Text style={styles.header}>My Events</Text>
      </View>

      <View style={styles.inputBox}>
        <Text style={styles.label}>Name of Event</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter event name"
          value={task}
          onChangeText={setTask}
        />

        <Text style={styles.label}>Date</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex. March 10, 2025 3:00 PM"
          value={date}
          onChangeText={setDate}
        />

        <TouchableOpacity style={styles.button} onPress={addEvent}>
          <Text style={styles.buttonText}>Add Event</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.listHeader}>Event List</Text>

      <FlatList
        data={events}
        renderItem={({ item, index }) => (
          <View style={styles.eventCard}>
            <Text style={styles.index}>#{index + 1}</Text>
            <Text style={styles.eventTask}>Event: {item.task}</Text>
            <Text style={styles.eventDate}>Date: {item.date}</Text>
            <TouchableOpacity style={styles.removeButton} onPress={() => setEvents(events.filter((_, i) => i !== index))}>
              <Text style={styles.removeButtonText}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
        keyExtractor={(item, index) => index.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F3FF', // soft pastel background
    paddingHorizontal: 18,
    paddingTop: 40,
  },
  headerBox: {
    backgroundColor: '#BDA7FF', // purple top bar
    paddingVertical: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    color: 'white',
  },
  inputBox: {
    backgroundColor: '#FFFFFF', // very soft lavender box
    padding: 18,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D6C8FF',
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#D6C8FF',
    borderRadius: 8,
    padding: 10,
    marginBottom: 14,
  },
  button: {
    backgroundColor: '#C5B3FF',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 5,
  },
  buttonText: {
    textAlign: 'center',
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  listHeader: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
  },
  eventCard: {
    backgroundColor: '#EFE9FF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  index: {
    fontWeight: '700',
    marginBottom: 6,
  },
  eventTask: {
    fontSize: 16,
    fontWeight: '500',
  },
  eventDate: {
    fontSize: 14,
    marginTop: 3,
  },
  removeButton: {
    marginTop: 8,
    backgroundColor: '#FF9AAC',
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  removeButtonText: {
    color: 'white',
    fontWeight: '600',
  },
});
