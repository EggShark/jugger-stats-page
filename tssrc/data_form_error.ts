export function addFormError(element: HTMLElement, message: string) {
	// modify the things to display error
	element.classList.add("invalid-input");
	console.log(message);
}