$(document).ready(function () {
    let scores = [0, 0];
    let currentScore = 0;
    let activePlayer = 0;
    let xRotation = 0;
    let yRotation = 0;
    const winningScore = 20;
    const cube = $('#dice-cube');


    function switchPlayer() {
        currentScore = 0;
        $('.player').eq(activePlayer).find('.current-score').text(currentScore);
        $('.player').removeClass('active');
        activePlayer = activePlayer === 0 ? 1 : 0;
        $('.player').eq(activePlayer).addClass('active');
    }

    function resetGame() {
        scores = [0, 0];
        currentScore = 0;
        activePlayer = 0;
        $('.total-score').text(0);
        $('.current-score').text(0);
        $('.player').removeClass('active');
        $('.player').eq(activePlayer).addClass('active');
        cube.css('transform', `rotateX(0deg) rotateY(0deg)`);
    }

    // Start game button
    $('#start-game-btn').click(function () {
        let player1Name = $('#player1-name').val().trim() || "Player 1";
        let player2Name = $('#player2-name').val().trim() || "Player 2";

        $('.player-1 .player-name').text(player1Name);
        $('.player-2 .player-name').text(player2Name);

        // Show popup
        $('#start-popup').removeClass('hidden');

        setTimeout(() => {
            $('.start-screen').hide();
            $('.game-container').removeClass('hidden');
            $('#start-popup').addClass('hidden');
        }, 2000);
    });
    $('#roll-btn').click(function () {
        $('#roll-btn').prop("disabled", true)
        const dice = Math.floor(Math.random() * 6) + 1;


        // Base spins to make the roll animated
        const baseSpinX = 360 * 4;
        const baseSpinY = 360 * 4;

        // Adjust based on dice face
        switch (dice) {
            case 1:
                xRotation = baseSpinX + 0;
                yRotation = baseSpinY + 0;
                break;
            case 2:
                xRotation = baseSpinX + 180;
                yRotation = baseSpinY + 0;
                break;
            case 3:
                xRotation = baseSpinX + 0;
                yRotation = baseSpinY - 90;
                break;
            case 4:
                xRotation = baseSpinX + 0;
                yRotation = baseSpinY + 90;
                break;
            case 5:
                xRotation = baseSpinX - 90;
                yRotation = baseSpinY + 0;
                break;
            case 6:
                xRotation = baseSpinX + 90;
                yRotation = baseSpinY + 0;
                break;
        }

        // Apply rotation
        cube.css('transform', `rotateX(${xRotation}deg) rotateY(${yRotation}deg)`);

        // Update score after animation (optional delay for realism)
        setTimeout(() => {
            if (dice !== 1) {
                currentScore += dice;
                $('.player').eq(activePlayer).find('.current-score').text(currentScore);

                if (scores[activePlayer] + currentScore >= winningScore) {
                    let winnerName = $('.player').eq(activePlayer).find('.player-name').text();

                    $('#start-popup').removeClass('hidden').addClass('winner')
                        .html(`<h2>🎉 ${winnerName} Wins! 🎉</h2><p>Game Over</p>`);

                    setTimeout(() => {
                        $('#start-popup').addClass('hidden').removeClass('winner');
                        resetGame();
                    }, 3000);
                }
            } else {
                switchPlayer();
            }
            setTimeout(() => {
                $('#roll-btn').prop("disabled", false)
            }, 700)
        }, 1500); // Delay matches dice roll duration
    });

    // Hold button
    $('#hold-btn').click(function () {
        scores[activePlayer] += currentScore;
        $('.player').eq(activePlayer).find('.total-score').text(scores[activePlayer]);

        if (scores[activePlayer] >= winningScore) {
            // Show winner popup
            let winnerName = $('.player').eq(activePlayer).find('.player-name').text();
            $('#start-popup').removeClass('hidden').addClass('winner').html(`<h2>🎉 ${winnerName} Wins! 🎉</h2><p>Game Over</p>`);

            setTimeout(() => {
                $('#start-popup').addClass('hidden').removeClass('winner');
                resetGame();
            }, 3000);
        } else {
            switchPlayer();
        }
    });

    // New game button
    $('#new-game-btn').click(function () {
        resetGame();
    });

    // Initialize game
    resetGame();
});
