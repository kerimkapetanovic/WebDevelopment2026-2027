# Tutorial 11 — React Hooks

**Task:** Create an Online Event Booking application using React, TypeScript and Tailwind CSS.

Your application must include:

1. Create separate `Header`, `EventCard` and `BookingSummary` components. Display three events: Technology Conference (€60), Design Workshop (€25) and Coding Bootcamp (€45). Each event must display its name, price and a short description.

2. Use `useState` to manage the participant's name and the booking status of each event. Allow participants to book an event and cancel an existing booking.

3. Create a `BookingContext` and a `BookingProvider` to manage a shared booking budget of €120. Use `useContext` inside the `EventCard` and `BookingSummary` components to access the available budget. Booking an event must reduce the available budget, while cancelling a booking must restore the corresponding amount. Disable the booking button if the participant cannot afford the event.

4. Use `useEffect` to save the participant's name to `localStorage` whenever it changes. Restore the previously saved name when the application is reopened or refreshed. Update the browser tab title to include the participant's name.

5. Use `useRef` to reference the participant's name input field. Add an "Edit Participant" button inside the `Header` component that automatically focuses the input field when clicked.

6. The `BookingSummary` component must display the number of booked events, total amount spent and remaining budget. Booked events must display a green "Booked" status, while available events must display a blue "Available" status.

7. Style the application using Tailwind CSS. Include background and text colors, padding, margins, rounded corners, responsive layouts and button hover effects. Visually distinguish booked events from available events.