import { Image } from "expo-image";
import { Dimensions, View } from "react-native";
import Animated, {
  interpolate,
  SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue
} from "react-native-reanimated";

type Props = {};

const images = [
  "https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80",
  "https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-36703721.jpg",
  "https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80",
  "https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-36703721.jpg",

  "https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80",
  "https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-36703721.jpg",
  "https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80",
  "https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-36703721.jpg",
  "https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80",
  "https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-36703721.jpg",

  "https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80",
  "https://thumbs.dreamstime.com/b/beautiful-rain-forest-ang-ka-nature-trail-doi-inthanon-national-park-thailand-36703721.jpg"
];

const { width } = Dimensions.get("screen");
const img = width * 0.24;
const gap = 12;
const imgTotal = img + gap;

function CarouselItem({
  image,
  index,
  scrollX
}: {
  image: string;
  index: number;
  scrollX: SharedValue<number>;
}) {
  console.log("rendering item index", index);
  console.log("rendering item scrollX", scrollX.value);

  const translateY = useAnimatedStyle(() => {
     const y = interpolate(
      scrollX.value,
      [ index - 1 , index, index + 1],
      [10, -30, 10]
     )
     return {
       transform: [
         {
           translateY: y
         }
       ]
     }
  })



  return (
    <Animated.View style={translateY}>
      <Image
        source={{ uri: image }}
        style={{ width: img, height: img, borderRadius: img / 2 }}
      />
    </Animated.View>
  );
}

function CircularSlider({}: Props) {
  const scrollX = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler((e) => {
    scrollX.value = e.contentOffset.x / imgTotal;
    // console.log(scrollX.value);
  });

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "flex-end",
        alignItems: "flex-end",
        paddingBottom: 40
      }}
    >
      <View
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: img + gap * 8
        }}
      >
        <Animated.FlatList
          contentContainerStyle={{
            paddingHorizontal: (width - img) / 2,
            gap: gap,
            paddingTop: 50
          }}
          data={images}
          keyExtractor={(_, index) => String(index)}
          renderItem={({ item, index }) => {
            return (
              <CarouselItem image={item} index={index} scrollX={scrollX} />
            );
          }}
          horizontal
          onScroll={onScroll}
          scrollEventThrottle={1000 / 60}
          snapToInterval={img + gap}
          decelerationRate="fast"
        />
      </View>
    </View>
  );
}

export default CircularSlider;
