
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

type User = {
  name: string;
  email: string;
  dob: string;
  phone: string;
  password: string;
};

type InputProps = {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  secure?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
};

function MyInput(props: InputProps) {
  return (
    <TextInput
      style={styles.input}
      placeholder={props.placeholder}
      value={props.value}
      onChangeText={props.onChangeText}
      secureTextEntry={props.secure}
      keyboardType={props.keyboardType || 'default'}
    />
  );
}

function MyButton(props: {
  title: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={props.onPress}
    >
      <Text style={styles.buttonText}>{props.title}</Text>
    </TouchableOpacity>
  );
}

function App() {
  const [screen, setScreen] = useState('signup');

  const [users, setUsers] = useState<User[]>([]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  function register() {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill required fields');
      return;
    }

    const newUser: User = {
      name: name,
      email: email,
      dob: dob,
      phone: phone,
      password: password,
    };

    setUsers([...users, newUser]);

    setLoginEmail(email);
    setName('');
    setEmail('');
    setDob('');
    setPhone('');
    setPassword('');

    setScreen('login');
  }

  function login() {
    const foundUser = users.find(
      user =>
        user.email === loginEmail &&
        user.password === loginPassword
    );

    if (foundUser) {
      Alert.alert('Success', 'User login successfully');
    } else {
      Alert.alert('Error', 'User not found');
    }
  }

  return (
    <View style={styles.container}>
      {screen === 'signup' ? (
        <>
          <Text style={styles.heading}>Sign Up</Text>

          <MyInput
            placeholder="Full Name"
            value={name}
            onChangeText={setName}
          />

          <MyInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <MyInput
            placeholder="Date of Birth"
            value={dob}
            onChangeText={setDob}
          />

          <MyInput
            placeholder="Phone Number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <MyInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secure={true}
          />

          <MyButton
            title="Register"
            onPress={register}
          />

          <TouchableOpacity onPress={() => setScreen('login')}>
            <Text style={styles.link}>
              Already have an account? Login
            </Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.heading}>Login</Text>

          <MyInput
            placeholder="Email"
            value={loginEmail}
            onChangeText={setLoginEmail}
            keyboardType="email-address"
          />

          <MyInput
            placeholder="Password"
            value={loginPassword}
            onChangeText={setLoginPassword}
            secure={true}
          />

          <MyButton
            title="Login"
            onPress={login}
          />

          <TouchableOpacity onPress={() => setScreen('signup')}>
            <Text style={styles.link}>
              Don't have an account? Sign Up
            </Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 30,
    color: '#222222',
  },

  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 14,
    marginBottom: 15,
    fontSize: 16,
  },

  button: {
    backgroundColor: '#2878D0',
    width: '100%',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

  link: {
    color: '#2878D0',
    marginTop: 20,
    fontSize: 15,
  },
});

export default App;
