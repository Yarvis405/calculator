const display = document.querySelector("#display")
const keypad = document.querySelector("#keypad")
const display_output = display.children[0];
const display_input = display.children[1]
const regex = /\d+(\.\d+)?|[+\-*%/]/g
let ans = 0;

const keys = [
    "AC", "+/-", "^", "/",
    7, 8, 9, "*",
    4, 5, 6, "-",
    1, 2, 3, "+",
    "ans", 0, ".", "="
]

function genKeypad(obj){
    for(let key of keys){
        const el = document.createElement("input")
        el.type = "button"
        el.value = key
        el.className = "key"
        
        obj.append(el)
        //console.log(el)
    }


}

class Calc {
    constructor({total, regex}) {
        this.total = total;
        this.regex = regex;
        this.operation = [];
        this.temp = [];
    }

    //parse the received string
    parse({total}){
        if (!total){
            return
        }

        const regex = /\d+(\.\d+)?|[+\-*%/^]/g
        let match

        while((match = (regex || this.regex).exec(total)) !== null){
            this.operation.push(match[0])
        }
    }

    multiply(operator){
        let lastResult = 0;
        let op = {}
        //lastIndext
        for(let i in this.operation) {
            //operator diccionary
            const opArr = {
                exponent: '^',
                multiply: '*',
                divide: '/',
                add: '+',
                substract: '-'
            }

            let check
            try { 
                //console.log(operator)

                check = this.operation[i].includes(opArr[operator]) 
                //console.log(check)
            } catch(e) {
                check = false
            }

            //console.log(check)

            if(check){
                //save values to operate with
                op = {
                    num1: parseFloat(this.operation[parseInt(i)-1]),
                    num2: parseFloat(this.operation[parseInt(i)+1]),
                }

                //save indexes to temp to remove the values later
                this.temp.push(parseInt(i)-1)
                this.temp.push(parseInt(i)+1)

                //console.log(this.operation)

                //remove the values and resets temp
                const remove = new Set(this.temp)
                this.operation = this.operation.filter((value, index) => !remove.has(index))
                this.temp = []

                //replace the operator for the result
                if(check){
                    //change according to operator if/case/object
                    const result = {
                        exponent: op.num1 ** op.num2,
                        multiply: op.num1 * op.num2,
                        divide: op.num1 / op.num2,
                        add: op.num1 + op.num2,
                        substract: op.num1 - op.num2
                    }

                    this.operation[i-1] = result[operator]

                    //check if theres any other operation of the same kind
                    if(check){
                        this.multiply()
                    } else {
                        console.log(this.operation[this.operation.length-1])
                        return "done"
                    }
                }

                //console.log(this.operation)
                //console.log(`${operation[parseInt(i)-1]} ${operation[i]} ${operation[parseInt(i)+1]}`)
                
            }


        }

        lastResult = this.operation[this.operation.length-1]
        return lastResult
        //console.log(this.newCalc)
    }

    init(){
        this.parse({total: this.total})

        if(this.operation.includes("^")){
            return this.multiply('exponent')
        }

        if(this.operation.includes("*")){
            return this.multiply('multiply')
        }
        if(this.operation.includes("/")){
            return this.multiply('divide')
        }
        if(this.operation.includes("+")){
            return this.multiply('add')
        }
        if(this.operation.includes("-")){
            return this.multiply('substract')
        }
    }
}

function keyPressed(obj){
    for(let key of obj.children){
        key.onclick = (e) => {
            if(key.value == "ans") {
                display_input.value += ans
                display_output.placeholder = ans

            } else if(key.value == "AC"){
                display_input.value = ""
                display_output.value = "";

            }else if(key.value == "+/-"){
                alert("not working yet")
            }else if(key.value == "="){
                const calc = new Calc({total: display_input.value, regex: regex})
                display_output.value = display_input.value
                ans = calc.init()
                display_input.value = ans
            }else {
                display_input.value += key.value
            }

        }
    }
}

window.onload = () => {
    genKeypad(keypad)
    keyPressed(keypad)
}