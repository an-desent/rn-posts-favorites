import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    padding: 16,
    backgroundColor: '#f2f2f2',
    flexGrow: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 12,
  },
  body: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333333',
    marginBottom: 20,
  },
  image: {
    width: 300,
    height: 300,
    borderRadius: 8,
    alignSelf: 'center',
    marginBottom: 24,
    backgroundColor: '#dddddd',
  },
  imagePlaceholder: {
    width: 300,
    height: 300,
    borderRadius: 8,
    alignSelf: 'center',
    marginBottom: 24,
    backgroundColor: '#dddddd',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteButton: {
    backgroundColor: '#2e7d32',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  favoriteButtonActive: {
    backgroundColor: '#c62828',
  },
  favoriteButtonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
});
