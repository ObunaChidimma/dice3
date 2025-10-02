# 🎲 PIG DICE GAME

By Obuna Chidimma

This is a simple Pig Dice Game built using HTML, CSS, and jQuery. In this game, two players take turns rolling a dice. Players accumulate points and try to reach a total score of 20 points to win. The game includes animations, dice rotation, and popups for the start and winner messages.

## 🚀 FEATURES
- Start Screen: Input player names and start the game.

- Game Screen: Show players, scores, and dice roll animations.

- Rolling Dice: 3D dice with rotating animation.

- Hold: Lock current points and switch to the next player.

- Winning: A player wins when reaching a score of 20, with a popup showing the winner.

- Reset: Reset the game for a new round.

## 🔧 TECHNOLOGIES USED
- HTML.

- CSS.

- GIT.

- JavaScript(jQUERY).

## 🎮 HOW TO PLAY
- Enter Names: Type in Player 1 and Player 2 names on the start screen.

- Start Game: Click Start Game to begin.

- Roll Dice: Click Roll Dice to roll the dice. You get points based on the dice roll, unless it’s a 1 (which means you lose your turn and your current score).

- Hold: Click Hold to save your current score and pass the turn to the other player.

- Win: First player to reach 20 points wins. A popup will display the winner!

 ## 📂 Project Structure
- css
 Copy
 Edit
- /Pig-Dice-Game

├── index.html       ← Main HTML file

├── style.css        ← CSS file for styling and animations

├── script.js        ← jQuery game logic

└── img/             
    ├── dice1.jpg
    ├── dice2.jpg
    ├── dice3.jpg
    ├── dice4.jpg
    ├── dice5.jpg
    └── dice6.jpg   ← Dice face images

  ##  ✨ Game Logic

- The index.html file contains the structure of the game, including:

- Start Screen for player name input and start button.

- Game Screen showing the game board with two players and their scores.

- Dice Container for the animated dice roll.

- Control Buttons for rolling the dice, holding the score, and starting a new game.

- Popup for Start and Winner.


## 🐞🐞 KNOWN BUGS 
At the moment, there are a few known bugs and improvements to be made:
- 🐞 The dice roll animation may not perfectly match the final dice number. This is due to the transition time set for the rotation, which can sometimes cause a slight delay in the result appearing.

- 🐞 The game doesn't handle network lag well if multiple players are interacting in real time, but this is a future enhancement.

If you find any other bugs or would like to contribute, please [open an issue](https://github.com/ObunaChidimma/pig-dice-game/issues).

## LICENSE
- MIT License

### CONTACT INFORMATION
- 📧 Email-address : obunachidimma@gmail.com
- 📱 Phone : 08057078220