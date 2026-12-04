# Tutorial 10 — React Fundamentals and Tailwind CSS

**Task:** Create a Movie Ticket Booking application using React, TypeScript and Tailwind CSS.

Your application must include:

1. Create separate `Header`, `Footer` and `MovieCard` components. Import and display them inside the `App` component.

2. The `MovieCard` component must receive two typed props, `title` (string) and `price` (number). Reuse the component to display three different movies: Avatar (€14), Gladiator (€11) and The Matrix (€9).

3. Use `useState` to manage the number of selected tickets for each movie, starting from 0. Add three buttons, "Add Ticket", "Remove Ticket" and "Reset", to manage the ticket quantity. Each movie must maintain its own independent state.

4. Limit the number of selected tickets to a minimum of 0 and a maximum of 5. Disable the "Remove Ticket" button when the quantity is 0 and the "Add Ticket" button when the quantity is 5.

5. Calculate and display the total price for each movie based on its ticket price and selected quantity. The total price must update automatically whenever the quantity changes.

6. Display "No tickets selected" in gray when the quantity is 0, "Tickets selected" in green when the quantity is between 1 and 4 and "Booking limit reached" in red when the quantity is 5.

7. Style the application using Tailwind CSS. Include background and text colors, padding, margins, rounded corners, a Flexbox layout and button hover effects.