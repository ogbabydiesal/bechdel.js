// Idea and Concept by Stella Nathenson
//FEATURES: returns true or false if bechdel is true or false
//input year gives back moves 
//input range 
// bechdel("some like it hot")

// output: true

const bechdelData = {
    "some like it hot": {
        "director": "billy wilder",
		"year": 1959,
        "stars": "marilyn monroe",
        "rating": 5
    },

    "to kill a mockingbird": {
        "director": "billy wilder",
		"year": 1962,
        "stars": "marilyn monroe",
        "rating": 2
    } 
};

function bechdel(movie) {
    movie = movie.trim().toLowerCase();
    if (bechdelData[movie]) {
        if (bechdelData[movie].rating >= 3) {
            let rating = bechdelData[movie].rating;
            return rating;
        } else {
            let log = "This movie does not pass the bechdel test.";
            return log;
        }
    } else {
        return false;
    }
}


function bechdelYear(submittedYear) {
    let matchedYears = [];
    console.log('reached this!')
    Object.keys(bechdelData).forEach(function(k) {
        bechdelData[k].year = parseInt(bechdelData[k].year);
        console.log(bechdelData[k].year)
        if (bechdelData[k].year === submittedYear) {
        matchedYears.push(bechdelData[k])
    }
});
    console.log(matchedYears)
}

