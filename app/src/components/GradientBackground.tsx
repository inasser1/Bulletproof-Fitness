import { Canvas, LinearGradient, Rect, vec } from "@shopify/react-native-skia";
import { StyleSheet, useWindowDimensions } from "react-native";

import { colors } from "@/theme/colors";

// Static gradient for now (top bg.primary -> bottom bg.elevated). This is the
// first real use of Skia in the app — a later pass can animate the gradient
// (e.g. drifting stops) once the static look is confirmed, per the "flowing
// background" idea from chat. Kept separate from screen content so any
// screen can drop it in behind its own layout.
export function GradientBackground() {
  const { width, height } = useWindowDimensions();

  return (
    <Canvas style={StyleSheet.absoluteFill}>
      <Rect x={0} y={0} width={width} height={height}>
        <LinearGradient start={vec(0, 0)} end={vec(0, height)} colors={[colors.bg.primary, colors.bg.elevated]} />
      </Rect>
    </Canvas>
  );
}
