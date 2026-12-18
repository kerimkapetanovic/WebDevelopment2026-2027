# Tutorial 12 — React Hooks and State Management

**Task:** Create a Smart Home Energy Management application using React, TypeScript and Tailwind CSS.

Your application must include:

1. Create separate `Header`, `DeviceCard` and `EnergySummary` components. Display three devices: Air Conditioner (1500 W), Television (200 W) and Computer (300 W) using typed props.

2. Create a custom hook called `useToggle` that uses `useState` to manage a boolean value. Use it inside each `DeviceCard` to turn devices on and off. All devices must initially be turned off.

3. Apply Lifting State Up by managing the total power consumption in the `App` component. Pass callback functions to each `DeviceCard` to update the total and display it in the `EnergySummary` component.

4. Create an `EnergyContext` and an `EnergyProvider` with a shared power limit of 1800 W. Use `useContext` inside `EnergySummary` to display the remaining available power.

5. Add an input field for the home name. Use `useEffect` to save the name to `localStorage` and restore it when the page is refreshed.

6. Use `useRef` to reference the `EnergySummary` section. Add a button in the `Header` that scrolls to this section when clicked.

7. Style the application using Tailwind CSS. Display active devices in green and inactive devices in gray. Display a red warning if the total power consumption exceeds the limit. Include Flexbox layouts, spacing, rounded corners and button hover effects.