# Memory Card Game (React + Vite)

A dynamic memory-testing game built with **React**. The objective is to click on every card without clicking the same one twice. The deck shuffles every time a selection is made.

## 🚀 Features
* **Dynamic Shuffling:** Uses a custom implementation of the Fisher-Yates shuffle algorithm to ensure randomness.
* **Real-time Score Tracking:** Tracks both current session score and high score.
* **Responsive UI:** Styled with CSS Flexbox for a clean, center-aligned card grid.
* **Asynchronous State Updates:** Efficiently manages state for card clicks and score comparisons.

## 🛠️ Technical Implementation
* **React Hooks:** Utilizes `useState` for managing game data, current score, and high score.
* **Component Architecture:** Clean separation between the main game logic (`rand.jsx`) and the card display component.
* **Data Driven:** Game cards are rendered dynamically from a central data object (`stickerData.jsx`).
* **API Assets:** High-quality imagery sourced from the PokeAPI sprites repository.

## 💻 Installation & Setup
1. **Clone the repository**
2. **Install dependencies:** `npm install`
3. **Start the development server:** `npm run dev`
4. **Open in browser:** `http://localhost:5173` (standard Vite port)

## 📝 Learning Outcomes
This project was part of a self-directed learning path through **The Odin Project**. I strengthened my understanding of React's "lifting state up" pattern and the importance of immutability when updating arrays and objects in state.
