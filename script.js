let input1 = document.querySelector(".input1")
let input2 = document.querySelector(".input2")
let input3 = document.querySelector(".input3")
let submit = document.querySelector(".car__button")
let form = document.querySelector(".car__form")

let cardTemplate = document.querySelector("#card-template")

let cardClone = cardTemplate.content.cloneNode(true)

let cars = document.querySelector(".cars")

cardClone.querySelector(".card__image").src = input1.value
cardClone.querySelector(".card__title").textContent = input2.value
cardClone.querySelector(".card__text").textContent = input3.value

form.addEventListener("submit", function(){

	event.preventDefault()

	let cardTemplate = document.querySelector("#card-template")

	let cardClone = cardTemplate.content.cloneNode(true)

	cardClone.querySelector(".card__image").src = input1.value
	cardClone.querySelector(".card__title").textContent = input2.value
	cardClone.querySelector(".card__text").textContent = input3.value

	cars.append(cardClone)

})