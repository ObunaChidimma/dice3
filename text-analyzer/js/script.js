function noInputtedWord(word,sentence) {
    if (word.trim().length === 0 || sentence.trim().length === 0) {
        return true
    }
    return false
}

function countVowels(text) {
    const vowels = 'aeiou';
    let count = 0;

    for (let char of text) {
        if (vowels.toLowerCase().includes(char.toLowerCase())) {
            count++;
        }
    }

    return count;
}

function countConsonants(text) {
    const consonants = 'aeiou';
    let count = 0;

    for (let char of text) {
        if (!(consonants.toLowerCase().includes(char.toLowerCase())) && text !== ' ' && char !== ' ') {
            count++;
        }
    }

    return count;
}

function wordCounter(text) {
    let realText = text.trim();
    let textArray = realText.split(" ");
    let counter = 0;
    if (realText.length === 0) {
        return 0;
    }

    textArray.forEach(function (word) {
        if (!Number(word) && word.length > 0) {
            counter++;
        }
    })

    return counter;
}


function numberOfOccurrencesInText(word, text) {
    let realText = text.trim();
    let realWord = word.trim();

    let wordArray = realText.split(" ");
    let counter = 0;

    if (noInputtedWord(word, text)) {
        return 0;
    }

    wordArray.forEach(function (element) {
        if (element.toLowerCase().includes(realWord.toLowerCase())) {
            counter++;
        }
    })

    return counter;
}



// UI Logic

function boldPassage(word, text) {
    if (noInputtedWord(word, text)) {
        return "";
    }

    let htmlString = "<p>";
    let textArray = text.split(" ");
    textArray.forEach(function (element) {
        if (word === element) {
            htmlString = htmlString.concat("<b>" + element + "</b>");
        } else {
            htmlString = htmlString.concat(element);
        }
        htmlString = htmlString.concat(" ");
    });
    return htmlString.trim() + "</p>";
}




$(document).ready(function () {
    $("form#word-counter").submit(function (event) {
        event.preventDefault();
        const passage = $("#text-passage").val();
        const word = $("#word").val();
        const wordCount = wordCounter(passage);
        const occurrencesOfWord = numberOfOccurrencesInText(word, passage);
        const vowelCount = countVowels(passage);
        const consonantsCount = countConsonants(passage);
        $("#total-count").html(wordCount);
        $("#selected-count").html(occurrencesOfWord);
        $("#bolded-passage").html(boldPassage(word, passage));
        $("#vowel-count").html(vowelCount);
        $("#consonants-count").html(consonantsCount);
    });
});