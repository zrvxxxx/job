import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  form: {
    gap: 16,
  },

  fieldGroup: {
    gap: 6,
  },

  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },

  input: {
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#e1e1e1',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#000',
  },

  textArea: {
    height: 100,
  },

  pickerContainer: {
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#e1e1e1',
    borderRadius: 8,
    overflow: 'hidden',
  },

  btnWrapper: {
    marginTop: 12,
  },

  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonPressed: {
    opacity: 0.8,
  },

  buttonDisabled: {
    backgroundColor: '#a3caff',
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
