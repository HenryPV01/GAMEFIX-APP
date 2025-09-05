// screens/HomeScreen.js
import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  Dimensions,
  Modal,
  Linking,
  TextInput,
  ScrollView,
  Alert
} from 'react-native';

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [webUrl, setWebUrl] = useState('https://www.google.com');
  const [webModalVisible, setWebModalVisible] = useState(false);

  const openAppInModal = () => {
    setModalVisible(true);
  };

  const openWebPage = () => {
    if (webUrl) {
      Linking.openURL(webUrl).catch(() => {
        Alert.alert('Error', 'No se pudo abrir la URL. Verifica que sea válida.');
      });
    } else {
      Alert.alert('Error', 'Por favor ingresa una URL válida');
    }
  };

  const openWebModal = () => {
    setWebModalVisible(true);
  };

  return (
    <ImageBackground
      source={{ uri: 'https://i.pinimg.com/originals/b4/a8/0d/b4a80d03846f79eb0cc3043b44ba938f.jpg' }}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>GameFix</Text>
          <Text style={styles.subtitle}>Tu plataforma de videojuegos</Text>

          <View style={styles.buttonContainer}>
            {/* Botón para abrir la app en modal */}
            <TouchableOpacity
              style={[styles.button, styles.primaryButton]}
              onPress={openAppInModal}
            >
              <Text style={styles.buttonText}>Ingresar a la App</Text>
            </TouchableOpacity>

            {/* Botón para abrir página web */}
            <TouchableOpacity
              style={[styles.button, styles.secondaryButton]}
              onPress={openWebModal}
            >
              <Text style={styles.buttonText}>Abrir Página Web</Text>
            </TouchableOpacity>
          </View>

          {/* Modal para la App */}
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => setModalVisible(false)}
          >
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Bienvenido a GameFlix</Text>
                <Text style={styles.modalText}>
                  ¿Qué te gustaría hacer?
                </Text>
                
                <TouchableOpacity
                  style={[styles.modalButton, styles.modalPrimaryButton]}
                  onPress={() => {
                    setModalVisible(false);
                    navigation.navigate('Home');
                  }}
                >
                  <Text style={styles.modalButtonText}>Explorar Juegos</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.modalButton, styles.modalSecondaryButton]}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.modalButtonText}>Cancelar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>

          {/* Modal para ingresar URL */}
          <Modal
            animationType="fade"
            transparent={true}
            visible={webModalVisible}
            onRequestClose={() => setWebModalVisible(false)}
          >
            <View style={styles.webModalContainer}>
              <View style={styles.webModalContent}>
                <Text style={styles.webModalTitle}>Abrir Página Web</Text>
                <Text style={styles.webModalText}>
                  Ingresa la URL que deseas visitar:
                </Text>

                <TextInput
                  style={styles.input}
                  value={webUrl}
                  onChangeText={setWebUrl}
                  placeholder="https://www.ejemplo.com"
                  placeholderTextColor="#888"
                  keyboardType="url"
                  autoCapitalize="none"
                  autoCorrect={false}
                />

                <View style={styles.webModalButtons}>
                  <TouchableOpacity
                    style={[styles.webModalButton, styles.webModalCancelButton]}
                    onPress={() => setWebModalVisible(false)}
                  >
                    <Text style={styles.webModalButtonText}>Cancelar</Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[styles.webModalButton, styles.webModalConfirmButton]}
                    onPress={() => {
                      openWebPage();
                      setWebModalVisible(false);
                    }}
                  >
                    <Text style={styles.webModalButtonText}>Abrir</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '90%',
    maxWidth: 400,
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#e50914',
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: 'rgba(21, 176, 228, 0.9)',
    marginBottom: 10,
    textShadowColor: 'rgba(139, 139, 139, 0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
  },
  subtitle: {
    fontSize: 18,
    color: 'white',
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    gap: 20,
  },
  button: {
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  primaryButton: {
    backgroundColor: 'rgba(212, 35, 41, 0.73)',
  },
  secondaryButton: {
    backgroundColor: 'rgba(14, 87, 222, 0.57)',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  // Estilos para el modal de la app
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(102, 100, 100, 0.8)',
  },
  modalContent: {
    width: '85%',
    backgroundColor: '#1a1a1a',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e50914',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#e50914',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalText: {
    fontSize: 16,
    color: 'white',
    marginBottom: 25,
    textAlign: 'center',
  },
  modalButton: {
    width: '100%',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  modalPrimaryButton: {
    backgroundColor: '#e50914',
  },
  modalSecondaryButton: {
    backgroundColor: '#666',
  },
  modalButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Estilos para el modal de URL
  webModalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  webModalContent: {
    width: '90%',
    maxWidth: 400,
    backgroundColor: '#1a1a1a',
    padding: 25,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  webModalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 15,
    textAlign: 'center',
  },
  webModalText: {
    fontSize: 16,
    color: 'white',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#2a2a2a',
    color: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#444',
  },
  webModalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },
  webModalButton: {
    flex: 1,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  webModalCancelButton: {
    backgroundColor: '#666',
  },
  webModalConfirmButton: {
    backgroundColor: '#007AFF',
  },
  webModalButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});