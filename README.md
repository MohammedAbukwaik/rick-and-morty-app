# Rick and Morty App — Bootcamp Technical Task

This project was built as part of the technical task for the bootcamp application.  
The goal was to create a small React + TypeScript app using the Rick and Morty API, with a characters page, search functionality, and a character details page.

---

## How I Worked on This Project

### 1. Project Setup
I started the project using *Vite + React + TypeScript* because it’s fast and lightweight.  
Then I installed the main libraries I needed:

- *React Router* for navigation  
- *TanStack Query* for handling API calls  
- *Axios* for requests  

I kept the setup simple but organized so I can scale the project easily if needed.

---

### 2. Project Structure
I organized the app into clear folders to keep everything clean and easy to maintain:

This structure helped me keep logic separated and readable.

---

### 3. Characters Page
On the characters page, I used *React Query* to fetch the list of characters.  
I added a search input so the user can search characters by name.  
I stored the search value in a small global state so when the user goes to the details page and returns back, the search stays as it is.

---

### 4. Character Details Page
The details page shows:

- Character image  
- Basic info (name, status, species, etc.)  
- A list of all episodes the character appeared in  

I fetched the episodes using multiple parallel requests to make it faster.

---

### 5. API Handling
React Query made the API handling much easier.  
I used caching, loading and error states, and created custom hooks for cleaner code:

- useCharacters()
- useCharacter()
- useEpisodes()

This kept the data logic completely separate from the UI.

---

### 6. TypeScript
I added TypeScript types for characters, episodes, and API responses.  
This helped me avoid many mistakes while building the project.

---

## ✔ Features I Completed

- Characters page  
- Search by name  
- Character details page  
- Episodes list  
- Clean project structure  
- React Query for all API calls  
- TypeScript + simple state management  

---