import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  container: {
    width: '90%',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
    elevation: 8,
    shadowColor: '#c20699ff',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: { fontSize: 26, fontWeight: 'bold', color: '#c4127dff', marginBottom: 15 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#060770ff', marginBottom: 10 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 10 },
  text: { fontSize: 16, color: '#333', textAlign: 'center', lineHeight: 24 },
  link: {
    color: '#ec10f4ff',
    textDecorationLine: 'underline',
    marginVertical: 5,
    fontSize: 16,
    textAlign: 'center',
  },
  footer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
  },
  pageIndicator: { fontSize: 14, color: '#333', marginBottom: 10 },
  navButtons: { flexDirection: 'row', justifyContent: 'center' },
  button: {
    backgroundColor: '#b9069cff',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 10,
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
