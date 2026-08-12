import {useMemo, useRef} from 'react';
import {Animated, Platform, StyleSheet} from 'react-native';

const FADE_DISTANCE = 24;
const EXTRA_FADE_HEIGHT = 72;

/** Android equivalent of iOS's free translucent header blur. No-op on iOS. */
export function useAndroidHeaderFade(backgroundColor: string, headerHeight: number) {
  const isAndroid = Platform.OS === 'android';
  const scrollY = useRef(new Animated.Value(0)).current;
  const onScroll = useRef(
    Animated.event([{nativeEvent: {contentOffset: {y: scrollY}}}], {useNativeDriver: true}),
  ).current;

  const opacity = useMemo(
    () =>
      isAndroid
        ? scrollY.interpolate({inputRange: [0, FADE_DISTANCE], outputRange: [0, 1], extrapolate: 'clamp'})
        : null,
    [isAndroid, scrollY],
  );

  if (!isAndroid || !opacity) {
    return {onScroll, overlay: null};
  }

  const totalHeight = headerHeight + EXTRA_FADE_HEIGHT;
  const solidStopPercent = (headerHeight / totalHeight) * 100;

  const overlay = (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.overlay,
        {
          height: totalHeight,
          opacity,
          backgroundImage: `linear-gradient(to bottom, ${backgroundColor} ${solidStopPercent}%, transparent)`,
        },
      ]}
    />
  );

  return {onScroll, overlay};
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
});
