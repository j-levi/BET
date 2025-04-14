# Web Development Project 7 - BET

Submitted by: **James Levi**

This web app: **is a Gen Z-inspired challenge forum built with React and Supabase. Users can post thrill-seeking challenges and view others’ challenges in real time. The core of the app is the "Bet" system — users can challenge others and interact with the posts by editing or deleting them.**

Time spent: **12** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **Create a new challenge**
  - Users can submit a challenge through a form and it is saved to the Supabase database
- [x] **Read all submitted challenges**
  - The homepage fetches and displays all entries from the database in chronological order
- [x] **Update an existing challenge**
  - Users can edit a challenge, and updates are reflected in the database and UI
- [x] **Delete a challenge**
  - Users can delete a post, which is removed from both the UI and the Supabase table

The following **optional** features are **not** implemented:

- [ ] Bet count functionality
- [ ] Total number of users per challenge

## What I Learned

In this lab, I learned how to integrate a full-stack web application using React for the frontend and Supabase as the backend. I practiced setting up and managing a database, performing CRUD operations through an API, and dynamically updating the UI based on real-time database interactions. I also reinforced my understanding of asynchronous JavaScript, state management in React, and database schema design.

## Video Walkthrough

Here's a walkthrough of implemented user stories:

<img src='client/public/preview.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with Kap

## Notes

One of the challenges I faced was structuring the Supabase calls correctly to align with the React component lifecycle. Ensuring that state updates occurred after async database interactions required precise use of `useEffect` and `await` keywords.

## License

    Copyright 2025 James Levi

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.