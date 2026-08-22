import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,      
    paddingHorizontal: 24,
    borderRadius: 10,       
    alignItems: 'center',      
    justifyContent: 'center', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,   
    width: '100%',     
    marginVertical: 8,
  },
  buttonPressed: {
    opacity: 0.8,           
    transform: [{ scale: 0.98 }],
  },
  text: {
    color: '#ffffff',  
    fontSize: 16,
    fontWeight: '600', 
    letterSpacing: 0.5, 
  },
});
