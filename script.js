function question(question_text, correct_answer, alternate_answer) {    
    let answer = prompt(question_text);

    if(answer == correct_answer || answer == alternate_answer){
        alert("Correct!");
    }
    else {
        alert("Try again!");
        question(question_text, correct_answer, alternate_answer);
    }
}

alert("Welcome to the Minecraft quiz! Answer all questions in only lowercase!")
question("What material makes the best armor?", "netherite");
question("How many meters is one minecraft block in real life?", 1, "one");
question("Which boss mob lives in the end dimension?", "ender dragon");
question("What are creepers afraid of?", "cats", "ocelots");
question("Can you build a snow golem sideways or upside down?", "yes");
question("What do you feed a wolf to tame it?", "bone", "bones");
question("What animal travels with the wandering trader?", "llama", "llamas");
question("What direction do sunflowers face?", "east");
alert("Congratulations!! You're a minecrat expert!!")