function calculate() {
    const x1Input = document.getElementById("x1Input");
    const x2Input = document.getElementById("x2Input");
    const y1Input = document.getElementById("y1Input");
    const y2Input = document.getElementById("y2Input");
    const result = document.getElementById("result");

    let x1 = Number(x1Input.value);
    let x2 = Number(x2Input.value);
    let y1 = Number(y1Input.value);
    let y2 = Number(y2Input.value);
    
    let calculated = Math.sqrt(Math.pow((x2 - x1), 2) + Math.pow((y2 - y1), 2));

    result.textContent = calculated


}