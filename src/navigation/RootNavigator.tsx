import {createStaticNavigation} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import DetailsScreen from '../screens/DetailsScreen/DetailsScreen';
import PostsScreen from '../screens/PostsScreen/PostsScreen';

export const RootStack = createNativeStackNavigator({
  screenOptions: {
    headerTransparent: true,
    headerStyle: {backgroundColor: 'transparent'},
    headerBackButtonDisplayMode: 'minimal',
    headerTitleAlign: 'center',
  },
  screens: {
    Posts: {
      screen: PostsScreen,
      options: {
        title: 'PostsScreen',
      },
    },
    Details: {
      screen: DetailsScreen,
      options: {
        title: 'DetailsScreen',
      },
    },
  },
});

const Navigation = createStaticNavigation(RootStack);

export default Navigation;
