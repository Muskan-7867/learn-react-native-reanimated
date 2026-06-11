import { View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming
} from "react-native-reanimated";

type Props = {};

function LikeButton({}: Props) {
  const scale = useSharedValue(0);

  const handleDoublePress = Gesture.Tap()
    .numberOfTaps(2)
    .onStart(() => {
      scale.value = 0;

      scale.value = withSequence(
        withSpring(1.5, undefined, (isClosed) => {
          if (isClosed) {
            scale.value = withSpring(0);
          }
        })
      );
    })
    .onEnd(() => {
      // scale.value = withTiming(0.5, {
      //   duration: 300,
      // });
      console.log("Double Press Ended");
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }]
    };
  });

  return (
    <GestureDetector gesture={handleDoublePress}>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Animated.View
          style={[
            {
              width: 100,
              height: 100,
              backgroundColor: "red",
              borderRadius: 50,
              marginTop: 20
            },
            animatedStyle
          ]}
        />
      </View>
    </GestureDetector>
  );
}

export default LikeButton;
