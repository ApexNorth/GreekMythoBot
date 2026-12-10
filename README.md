# Greek Mythology Bot
Chat with a Greek God and learn about their life and their secrets.
## Instructions
## MARKERS, PLEASE READ
### To run the chatbot, please follow these instructions:
1. Clone the repo
2. `cd GreekMythoBot`
3. `npm install`
4. `cd frontend`
5. `npm install`
6. `cd ..`
#### API KEY (Program works without this key)
7. create a `.env` file and paste the API key from the top of the Project Report into it.
8. `npm run dev`

If you have never used git before :
### Installation
1. Download Git. https://git-scm.com/install/windows
### Cloning the repo
#### Option 1 - Using HTTPS:
1. Click on your profile picture->Settings->Developer Settings->Personal Access Tokens->Tokens(Classic)->Genereate New Token (Classic)
2. Keep the token safe once you leave the page it will disappear
3. Click the green <> Code button in the top right corner of this page. 
4. Under clone, click "HTTPS"
5. Open terminal or command prompt and navigate to a folder of your choice or open terminal/cmd from a directory within file explorer.
6. Type the following `git clone copiedlink` press enter.
7. Enter you git username.
8. Enter your git password.
9. Open this folder, this will be the working directory.

#### Option 2 - Using SSH
After this setup you will not have to enter your user/password each time.
1. Follow these instructions here page: https://docs.github.com/en/authentication/connecting-to-github-with-ssh
2. Click the green <> Code button in the top right corner of this page. 
3. Under Clone click "SSH"
4. Open terminal or command prompt and navigate to a folder of your choice or open terminal/cmd from a directory within file explorer.
5. Type the following `git clone copiedlink` press enter.
6. Open this folder, this will be the working directory.


### Creating a branch
To avoid pushing buggy code to the main branch, you should work on a seperate branch instead.

#### Check you have the latest code
1. Switch to the main branch `git checkout main`
2. Pull the latest code `git pull origin main`
#### Create a new branch
1. Type the following: `git checkout -b feature/feature-name`
(The `-b` flag tells git to switch us to this branch after creation)

You now have a branch to work on.

#### Commiting your changes.
1. (optional) type `git status` This will show you all the files you have changed, make sure this is correct and nothing has sneaked in.
2. Add you changes `git add .`
3. Commit your changes `git commit -m "SHORT message"`

#### Push your changes to the repo
1. Type `git push origin feature/feature-name` (`feature-name` is the EXACT same name you used to create the branch).

#### Merging with main
After the testing of the branch is complete.
1. Head to the github repository on the website.
2. There will be some message in a yellow box. Click on "Compare & Pull Request"
3. Write a note describing what you have changed or fixed.
4. Click "Create Pull Request"

Before merging PLEASE test that there is no bugs on your branch.

## Bug Tracking
If you have found a bug, use the Issue Tracker (Click Issues at the top). The page is pretty self-explanatory, just remember to use labels. If there is a feature you would like to add we you can use the enhancement label. Later on we can use milestones to make it look more professional.

## How to Run
To run the site you will need to setup a couple of things.

### Setting up
1. Install NodeJS on your machine, you can get it from here:
   https://nodejs.org/en/download
2. Clone the repo (If you followed the instructions above, you can skip this step)
3. Open terminal/cmd within the folder you cloned (or navigate there)
4. Type the following `npm install` to install the backend.
5. Navigate to the `frontend` folder and open terminal.
6. Type `npm install`


### Option 1: Running the app with two terminals
Running the app will require the use of two terminals.
1. Navigate and open a terminal inside the repo root folder (the folder with `server.js` inside).
2. Type `node server.js` To start the server.
3. Navigate and open a terminal/cmd inside the `frontend` folder.
4. Type `npm run dev` To start Vite.
5. Open your web browser and navigate to `http://localhost:5173/`

### Option 2: Running the app with a single terminal.
You can streamline the process by entering the following command from terminal/cmd within the root folder.
`npm run dev`
Then navigate to:`http://localhost:5173/`

### *NEW*
If you receive an error about SQLite. Run the following command:
`npm install better-sqlite3`

### Running the tests
The front end has unit tests (small automated tests that check one function at a time, using Vitest).
1. Open a terminal inside the `frontend` folder (run `npm install` there first if you haven't).
2. Type `npm test`
3. It runs every `*.test.js` file and tells you how many passed. You don't need the server running.

Test files sit next to the code they test, e.g. `src/utils/checks.js` and `src/utils/checks.test.js`. If you change one of those files, run `npm test` before you push. The full list of what's tested is in `docs/testing/testing-log.md` ("Unit tests (Vitest)").

Because React is well, Reactive. You don't need to restart the server when working with anything on the frontend all changes should display as soon as they saved.

**This readme was written in Markdown, please continue to use this format for this file.*
