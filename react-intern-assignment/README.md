# My React Internship Assignment - Vasundharaa Geo Technologies

Hi! I have built this single-page application as part of my React Developer Intern assignment. I focused on making the UI clean and keeping the code modular.

##  Things I used:
* Vite + React
* Tailwind CSS for styling
* LocalStorage for saving data (Todo & Timer)

##  What's Inside?

### Task 1: Todo App
I added a priority system (High/Medium/Low) and filter buttons. I also used `useEffect` to make sure the tasks don't disappear when the page is refreshed.

### Task 2: User Form
Built a registration form with validation. I used Regex for email checking and added a simple "Show/Hide" toggle for the password field.

### Task 3: Progress Tracker
Implemented multiple sliders. The main progress bar shows the average. If any sub-task is below 40%, the bar turns red automatically.

### Task 4: Timer
This was the most challenging part. I used a 10ms interval for precision and saved the timestamp to LocalStorage so the timer keeps running even if the user refreshes the page.

### Task 5: Live Search
Created a list search where the matching letters are highlighted in bold/yellow using Regex split logic.

##  How to run:
1. `npm install`
2. `npm run dev`