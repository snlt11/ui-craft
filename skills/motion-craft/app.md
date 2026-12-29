# Movement in a mobile app (React Native, Expo)

Checked against Expo 58, Reanimated 4.7, Gesture Handler 3.3, Worklets 0.13. Other versions: look at the types in `node_modules` first, names change a lot.

- **Screens, tabs and the back swipe belong to the system.** Don't build them yourself. Tabs: `animation: 'none'`.
- **Never `setState` while a finger moves or a list scrolls.** Shared value, then `useAnimatedStyle`. Tell React once, at the end: `scheduleOnRN(fn, arg)`
  (`runOnJS` is the old name).
- **Shared values with `.get()` and `.set()`,** never read or written while React draws. A function called in a gesture starts with `'worklet';`.
- **Only `transform` and `opacity`.** Never animate `elevation`, `boxShadow` or the strength of a `BlurView` on Android: fade a finished layer.
- **Press:** answer at press-in, act at press-out, 44 high (`hitSlop` when it looks smaller).
- **After a finger: a spring without bounce** that keeps the finger's speed. Everything else: `withTiming`.
- **"Reduce motion":** Reanimated follows the system setting by default. Check that the end state is still right.

```tsx
import { useWindowDimensions } from 'react-native';
import { usePanGesture } from 'react-native-gesture-handler';
import { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

/** Swipe down to close. Put the gesture on the handle, not on the scrolling list. */
export function useSwipeToClose(onClose: () => void, height: number) {
    const window = useWindowDimensions();
    const y = useSharedValue(0);
    const from = useSharedValue(0);

    const gesture = usePanGesture({
        activeOffsetY: [-10, 10],
        failOffsetX: [-10, 10],
        onActivate: () => {
            from.set(y.get());
        },
        onUpdate: (event) => {
            const next = from.get() + event.translationY;
            y.set(next < 0 ? next * 0.2 : next);
        },
        onDeactivate: (event) => {
            const quick = event.velocityY > 400;
            const back = event.velocityY < -200;
            const closes = !event.canceled && !back && (quick || y.get() > height * 0.4);
            y.set(
                withSpring(closes ? window.height : 0, {
                    duration: 280,
                    dampingRatio: 1,
                    velocity: event.velocityY,
                }),
            );
            if (closes) {
                scheduleOnRN(onClose);
            }
        },
    });

    const style = useAnimatedStyle(() => ({ transform: [{ translateY: y.get() }] }));

    return { gesture, style };
}
```

The project has its own drawer? Use that one, and only compare it with the 9 rules.
