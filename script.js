const gen_no=Math.floor((Math.random()*100)+1);
let previous_guess=[],remain_guess=10;
const body=document.body;
const prev_guess_field=body.querySelector(".guesses");
const rem_guess_field=body.querySelector(".lastResult");
const result_field=body.querySelector(".lowOrHi");
let input_field=document.querySelector("#guessField");
body.addEventListener("submit",(event)=>{
    event.preventDefault();
    if(event.target.className==="form"){
        const guess_no=parseInt(input_field.value);
        if(!guess_no || guess_no<1 || guess_no>100){
            alert("Enter valid input");
            location.reload();
            return;
        }
        previous_guess.push(guess_no)
        remain_guess--;
        prev_guess_field.textContent=previous_guess;
        rem_guess_field.textContent=remain_guess;
        input_field.value="";
        if(guess_no<gen_no) result_field.innerHTML=`<h2>Guess higher</h2>`;
        else if(guess_no>gen_no) result_field.innerHTML=`<h2>Guess lower</h2>`;
        else{
            result_field.innerHTML=`<h2>Congrats! You guessed right</h2>`;
            setTimeout(()=>location.reload(),2500);
        }
        if(remain_guess<=0 && guess_no!==gen_no){
            alert(`You are out of guesses, the number was ${gen_no}`);
            location.reload();
            return;
        }
    }
});