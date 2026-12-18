# Tutorial 12 — React Hooks and State Management

**Task:** Create a Travel Luggage Management application using React, TypeScript and Tailwind CSS.

Your application must include:

1. Create separate `Header`, `LuggageCard` and `LuggageSummary` components. Display three luggage items: Suitcase (15 kg), Backpack (5 kg) and Travel Bag (8 kg) using typed props.

2. Create a custom hook called `useToggle` that uses `useState` to manage a boolean value. Use it inside each `LuggageCard` to add or remove luggage items from the trip. All items must initially be unselected.

3. Apply Lifting State Up by managing the total luggage weight in the `App` component. Pass callback functions to each `LuggageCard` to update the total weight and display it in the `LuggageSummary` component.

4. Create a `LuggageContext` and a `LuggageProvider` with a shared weight limit of 25 kg. Use `useContext` inside `LuggageSummary` to display the remaining available weight.

5. Add an input field for the passenger's name. Use `useEffect` to save the name to `localStorage` and restore it when the page is refreshed.

6. Use `useRef` to reference the `LuggageSummary` section. Add a button in the `Header` that scrolls to this section when clicked.

7. Style the application using Tailwind CSS. Display selected luggage items in green and unselected items in gray. Display a red warning if the total luggage weight exceeds the limit. Include Flexbox layouts, spacing, rounded corners and button hover effects.