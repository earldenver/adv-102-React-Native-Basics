import { useState } from 'react';
import { View, TextInput } from 'react-native';

export default function SearchBar() {
  const [text, setText] = useState('');

  return (
    <View style={{ marginVertical: 10 }}>
      <TextInput
        placeholder="Search..."
        value={text}
        onChangeText={setText}
        style={{ borderWidth: 1, padding: 5 }}
      />
    </View>
  );
}