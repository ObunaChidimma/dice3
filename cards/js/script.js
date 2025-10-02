$(document).ready(function () {
    const suits = ['Hearts', 'Diamond', 'Clubs', 'Spades'];
    const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
    let result = '<li>'

    suits.forEach((word) => {

        ranks.forEach((number) => {
            result += word  +  " of" + " " + number + '<li>' + '<br>'
        });

        $('#deckList').html(result)
    });

});
