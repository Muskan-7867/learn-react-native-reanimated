import { Button, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
  Easing
} from "react-native-reanimated";
import LikeButton from "./LikeButton";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import CircularSlider from "./CircularSlider";

export default function HomeScreen() {
  const width = useSharedValue(100);
  const translateX = useSharedValue(0);
  const rotateX = useSharedValue(0);

  const handlePress = () => {
    ((translateX.value = withSequence(
      withSpring(translateX.value - 50, {
        duration: 500
      }),
      withSpring(translateX.value + 50, {
        duration: 500
      }),
      withSpring(translateX.value, {
        duration: 500
      })
    )),
      (rotateX.value = withDelay(1500, withSequence(
        withTiming(withSpring(rotateX.value + 10), {
          duration: 10,
          easing: Easing.elastic(1.5)
        }),
         withTiming(withSpring(rotateX.value - 10), {
          duration: 10,
          easing: Easing.elastic(1.5)
        }),
         withTiming(withSpring(rotateX.value + 10), {
          duration: 10,
          easing: Easing.elastic(1.5)
        }),
      
        withSpring(rotateX.value)
      ))));

  };

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { rotateZ: rotateX.value + "deg" },
        { translateX: translateX.value }
      ]
    };
  });

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <CircularSlider />
    {/* <LikeButton /> */}
    </GestureHandlerRootView>
    // <View
    //   style={{
    //     display: "flex",
    //     flexDirection: "column",
    //     justifyContent: "center",
    //     alignItems: "center",
    //     height: "100%",
    //     gap: 40
    //   }}
    // >
    //   <Animated.View
    //     style={[
    //       {
    //         width: width,
    //         height: 100,
    //         backgroundColor: "red"
    //       },
    //       animatedStyle
    //     ]}
    //   />
    //   <Button title="Click me" onPress={handlePress} />
    // </View>
  );
}

const styles = StyleSheet.create({});
