import { Platform, StatusBar, StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  buttonWrapper: {
    overflow: 'hidden',
    borderRadius: 16,
    backgroundColor: 'green'
  },
  button: {
    backgroundColor: '#333',
    height: 62,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonActive: {
    opacity: Platform.OS === 'ios' ? 0.7 : 1
  },
  buttonDisbled: {
    backgroundColor:'#ccc',
    color: ''
  },
  buttonLabel: {
    color: 'white',
    fontWeight: 'bold',
  },
  buttonLabelDisebled: {
    color: '#888',
    fontWeight: 'bold'
  },
});
