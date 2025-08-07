// GawMover – Basic React Native App with Expo
// Features: Task log, time in/out, optional GPS (mocked), remarks

import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';

export default function App() {
  const [task, setTask] = useState('');
  const [remarks, setRemarks] = useState('');
  const [log, setLog] = useState([]);
  const [timeIn, setTimeIn] = useState(null);

  const handleTimeIn = () => {
    const now = new Date().toLocaleTimeString();
    setTimeIn(now);
  };

  const handleTimeOut = () => {
    const timeOut = new Date().toLocaleTimeString();
    setLog([...log, {
      id: Date.now().toString(),
      task,
      remarks,
      timeIn,
      timeOut,
    }]);
    setTask('');
    setRemarks('');
    setTimeIn(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>🛠️ GawMover Logger</Text>

      <Button title="Time In" onPress={handleTimeIn} disabled={timeIn !== null} />
      <Text style={styles.timeText}>Time In: {timeIn || '--:--'}</Text>

      <TextInput
        style={styles.input}
        placeholder="Task description"
        value={task}
        onChangeText={setTask}
      />

      <TextInput
        style={styles.input}
        placeholder="Remarks / Notes"
        value={remarks}
        onChangeText={setRemarks}
      />

      <Button title="Time Out & Save Task" onPress={handleTimeOut} disabled={!task || !timeIn} />

      <Text style={styles.subheading}>📋 Task Log</Text>
      <FlatList
        data={log}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.logItem}>
            <Text>🕒 {item.timeIn} ➡️ {item.timeOut}</Text>
            <Text>🔧 {item.task}</Text>
            <Text>📝 {item.remarks}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 40 },
  heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  subheading: { fontSize: 18, marginTop: 20, marginBottom: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10 },
  timeText: { marginVertical: 10 },
  logItem: { marginBottom: 10, padding: 10, backgroundColor: '#eee', borderRadius: 5 }
});
