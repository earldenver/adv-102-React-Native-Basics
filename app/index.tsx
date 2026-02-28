import {
  Alert,
  Button,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { useRouter } from 'expo-router';
import { useState } from 'react';
import SearchBar from '../components/SearchBar';

export default function HomeScreen() {
  const router = useRouter();

  const [text, setText] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const data = [
    { id: '1', name: 'Item 1' },
    { id: '2', name: 'Item 2' },
    { id: '3', name: 'Item 3' },
  ];

  return (
    <ScrollView>
      <View style={{ padding: 20 }}>
        <Text>Home Screen</Text>

        <Image
          source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
          style={{ width: 100, height: 100 }}
        />

        <SearchBar />

        <Button title="Go to Orders" onPress={() => router.push('/orders')} />

        {/* FORM ELEMENTS */}
        <KeyboardAvoidingView>
          <TextInput
            placeholder="Enter text"
            value={text}
            onChangeText={setText}
            style={{ borderWidth: 1, marginTop: 10 }}
          />

          <TouchableOpacity onPress={() => Alert.alert('Pressed')}>
            <Text>Press Me</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>

        {/* LIST */}
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <Text>{item.name}</Text>}
        />

        {/* MODAL */}
        <Button title="Show Modal" onPress={() => setModalVisible(true)} />

        <Modal visible={modalVisible}>
          <View style={{ padding: 20 }}>
            <Text>This is a modal</Text>

            <Button
              title="Close Modal"
              onPress={() => {
                setModalVisible(false);
                Alert.alert('Modal closed');
              }}
            />
          </View>
        </Modal>
      </View>
    </ScrollView>
  );
}