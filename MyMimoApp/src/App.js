
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, Image, ScrollView } from 'react-native';

export default function App() {
  const [text, setText] = useState("");
  const [img, setImg] = useState(null);
  const [time, setTime] = useState("");
  const [logs, setLogs] = useState([]);

  // Simple time trigger simulation
  useEffect(() => {
    if(!time) return;
    const id = setInterval(() => {
      setLogs(l => [...l, "Triggered at: " + new Date().toLocaleTimeString()]);
    }, parseInt(time) * 1000);
    return () => clearInterval(id);
  }, [time]);

  return (
    <ScrollView>
      <View style={{padding:20}}>
        <Text>My MIMO Automation APK App</Text>

        <TextInput
          placeholder="Type self text"
          value={text}
          onChangeText={setText}
          style={{borderWidth:1, marginVertical:10}}
        />

        <Button title="Add Sample Image" onPress={() => setImg("https://placekitten.com/200/200")} />

        {img && <Image source={{uri:img}} style={{width:200, height:200}} />}

        <TextInput
          placeholder="Time trigger seconds"
          value={time}
          onChangeText={setTime}
          style={{borderWidth:1, marginVertical:10}}
        />

        <Button title="Save Log" onPress={() => setLogs(l => [...l, text])} />

        {logs.map((i,k)=><Text key={k}>{i}</Text>)}

      </View>
    </ScrollView>
  );
}
