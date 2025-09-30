
function desabilitarOptions(nomequestao){
	let options = document.getElementsByName(nomequestao);
	console.log(options);
	options.forEach(option => {
     if(!option.checked){
		option.disabled = true;
	 }
	})
}
function playSound(){
	const clickSound = document.getElementById('selecionaSom');
    clickSound.play();
}

function submitQuiz(){
	let respostasCorretas = {
		q1:'D',
		q2:'A',
		q3:'B',
		q4:'D',
		q5:'E',
		q6:'B',
		q7:'E',
		q8:'A',
		q9:'B',
		q10:'B',
	}

	const form = document.getElementById('quiz-form');
	let score = 0;

	for(key in respostasCorretas){
		let respostasUsuario = form.elements[key].value
		if( respostasUsuario ===  respostasCorretas[key]){
			score++;
		}
	}

	const resultado = document.getElementById('resultado');
    resultado.innerHTML = `Você acertou ${score} de 10 perguntas`;

    if (score === 10){
        const venceuSom = document.getElementById('venceuSom');
        venceuSom.play();
    }
    else if (score >= 5 && score <= 8){
        const perdeuSom = document.getElementById('perdeuSom');
        perdeuSom.play();
    }
    else if (score >= 3 && score <= 4){
        const perdeuSom = document.getElementById('perdeusom3a5');
        perdeuSom.play();
    }
    else if (score >= 0 && score <= 2){
        const perdeuSom = document.getElementById('perdeusom5a8');
        perdeuSom.play();
    }

	document.getElementById('resetButton').disabled = false 
	document.getElementById('submitQuizId').disabled = true;

}

function resetQuiz(){
	const form  = document.getElementById('quiz-form');
	form.reset();

	let options = document.querySelectorAll('input[type="radio"]');
	options.forEach(option =>{
		option.disabled = false;
	})
    const resultado = document.getElementById('resultado');
	resultado.innerHTML = '';

	document.getElementById('submitQuizId').disabled = false;
	document.getElementById('resetButton').disabled = true;
}