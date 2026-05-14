
// GRADING SYSTEM
function calculateGrade () {
    let studentMat = document.getElementById('studentId').value;
    let grade = document.getElementById('score').value;
    let result = document.getElementById('result')
    let quote = document.getElementById('quote')

    if (grade >= 4.50 && grade <= 5.00) {
        result.innerHTML = studentMat + ": First Class Division" 
        quote.innerHTML = " Na you write the exam or na calculator write am for you? 😭😂First Class ke? Please leave some intelligence for the rest of us 😎📚 Congratulations!!! you are a Champion"
    } else if (grade >= 3.50 && grade < 4.49) {
        result.innerHTML = studentMat + ": Second Class Division (Upper Division)"
        quote.innerHTML = "Ahhh Upper Credit gang! 🥳You tried well ooo… small small, greatness is loading 🚀📖"
    } else if (grade >= 2.40 && grade < 3.49 ){
        result.innerHTML = studentMat + ": Second Class Division (Lower Division)"
        quote.innerHTML = "You and success dey do ‘come closer, go back’ 🤣But no worry, result still dey smile at you 😎👍"
    } else if (grade >= 1.50 && grade < 2.39) {
        result.innerHTML =  studentMat + ": Third Class Honours"
        quote.innerHTML = "At least na class you still get 😭😂Some people still dey search for their result button 💀📚"
    } else if (grade >= 1.00 && grade < 1.49){
        result.innerHTML = studentMat + ": Pass"
        quote.innerHTML = "Pass na pass abeg 😌No be everybody wan collect carryover like souvenir 😂🎒"
    } else if (grade >= 0.00 && grade < 0.99){
        result.innerHTML = studentMat + ": Fail"
        quote.innerHTML = "Omo… this result need serious motivational speaker 🎤😂 But relax, champions don fail before too"
    } else 
        result.innerHTML = "Invalid CGPA"
        quote.innerHTML = "Please enter a valid CGPA between 0.00 and 5.00"
}
