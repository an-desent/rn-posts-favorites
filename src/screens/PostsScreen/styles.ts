import {StyleSheet} from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  listContent: {
    padding: 12,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  listFooter: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  errorText: {
    color: '#b00020',
    textAlign: 'center',
    fontSize: 15,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    // Transparent by default so toggling itemFavorite only swaps a color,
    // not the layout.
    borderWidth: 1,
    borderColor: 'transparent',
    shadowColor: '#000000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  itemFavorite: {
    backgroundColor: '#fdf3d9',
    borderColor: '#c9972e',
  },
  itemTextContainer: {
    flex: 1,
    marginRight: 12,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  itemBody: {
    fontSize: 13,
    color: '#555555',
  },
  thumbnail: {
    width: 32,
    height: 32,
    borderRadius: 4,
    backgroundColor: '#dddddd',
  },
});
