function findMin(arr) {
	let min = arr[0];
	let minIndex = 0;

	console.log(arr);

	for (let i = 1; i <= arr.length - 1; i++) {
		if (arr[i] < min) {
			min = arr[i];
			minIndex = i;
		}
	}

	console.log(min, minIndex);
	return {
		min: min,
		minIndex: minIndex,
	};
}

function generateRandomArray() {
	const arr = [];
	const numberOfElements = Math.floor(Math.random() * 25);
	console.log(numberOfElements);
	for (let i = 0; i <= numberOfElements - 1; i++) {
		arr.push(Math.floor((Math.random() - 0.5) * 100));
	}
	return arr;
}

const arr = generateRandomArray();
displayArray(arr);
const numberInput = document.getElementById('number');
const addNumberToArrayButton = document.getElementById('add-to-array-btn');

addNumberToArrayButton.addEventListener('click', addNumbersToArray);

function addNumbersToArray() {
	const number = Number(numberInput.value);
	arr.push(number);
	numberInput.value = '';
	displayArray(arr);
}

function displayArray(arr) {
	const arrayContainer = document.querySelector('.array-container');
	arrayContainer.innerHTML = '';
	for (let i = 0; i <= arr.length - 1; i++) {
		arrayContainer.innerHTML += `<div class='arr-elem'>
         ${arr[i]}
      </div>
      `;
	}
}

const findMinButton = document.getElementById('find-min-btn');
findMinButton.addEventListener('click', highlightMinValue);

function highlightMinValue() {
	const minInfo = findMin(arr);
	const minIndex = minInfo.minIndex;

	const arrayElements = document.getElementsByClassName('arr-elem');
	arrayElements[minIndex].style.color = 'red';
}
