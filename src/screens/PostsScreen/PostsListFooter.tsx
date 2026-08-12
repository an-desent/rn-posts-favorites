import React from 'react';
import {ActivityIndicator, View} from 'react-native';
import {styles} from './styles';

interface Props {
  visible: boolean;
}

function PostsListFooter({visible}: Props) {
  if (!visible) {
    return null;
  }

  return (
    <View style={styles.listFooter}>
      <ActivityIndicator color="#3f51b5" />
    </View>
  );
}

export default React.memo(PostsListFooter);
