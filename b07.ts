function processInput(input: string | number | boolean): void {
    if (typeof input === "string") {
        const isNumeric = /^\d+$/.test(input);
        if (isNumeric) {
            const num = Number(input);
            const square = num * num;
            console.log(square);
        } else {
            const letters = input.match(/[a-zA-Z]/g);
            let count = 0;
            if (letters) {
                count = letters.length;
            }
            console.log(count + " ký tự chữ cái");
        }
    } else if (typeof input === "number") {
        if (input < 2 || !Number.isInteger(input)) {
            console.log("Không phải số nguyên tố");
            return;
        }
        for (let i = 2; i <= Math.sqrt(input); i++) {
            if (input % i === 0) {
                console.log("Không phải số nguyên tố");
                return;
            }
        }
        console.log("Là số nguyên tố");
    } else if (typeof input === "boolean") {
        if (input) {
            console.log("Giá trị là true - tiến hành xử lý");
        } else {
            console.log("Giá trị là false - dừng xử lý");
        }
    }
}
