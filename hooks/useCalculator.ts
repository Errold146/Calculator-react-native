import { useEffect, useRef, useState } from "react"

enum Operator {
    add = '+',
    subtrack= '-',
    multiply = 'x',
    divide = '÷'
}

export const useCalculator = () => {

    const [formula, setFormula] = useState('0')
    const [number, setNumber] = useState('0')
    const [prevNumber, setPrevNumber] = useState('0')

    const lastOperation = useRef<Operator>(undefined)

    useEffect(() => {
        if ( lastOperation.current ) {
            const firstFormulaPart = formula.split(' ').at(0)
            setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`)

        } else {
            setFormula(number)
        }
    }, [number])
    

    useEffect(() => {
        const subResult = calculatSubResult()
        setPrevNumber(`${subResult}`)
    }, [formula])
    
    // Funcionalidad de la tecla "C"
    const clean = () => {
        setFormula('0')
        setNumber('0')
        setPrevNumber('0')

        lastOperation.current = undefined
    }

    // Cambio de positivo a negativo y viceversa
    const toggleSing = () => {
        if ( number.includes('-') ) {
            return setNumber( number.replace('-', '') )
        }

        setNumber( '-' + number )
    }

    // Eliminar el último dígito
    const deleteLast = () => {
        let currentSing = ''
        let temporalNumber = number

        if ( number.includes('-') ) {
            currentSing = '-'
            temporalNumber = number.substring(1)
        }

        if ( temporalNumber.length > 1 ) {
            return setNumber( currentSing + temporalNumber.slice(0, -1) )
        }

        setNumber('0')
    }

    const setLastNumber = () => {
        calcResult()

        if ( number.endsWith('.') ) {
            setPrevNumber(number.slice(0, -1))
        } 

        setPrevNumber(number)
        setNumber('0')
    }

    // División
    const divideOperation = () => {
        setLastNumber()
        lastOperation.current = Operator.divide
    }
    
    // Multiplicación
    const multiplyOperation = () => {
        setLastNumber()
        lastOperation.current = Operator.multiply
    }
    
    // Resta
    const subtrackOperation = () => {
        setLastNumber()
        lastOperation.current = Operator.subtrack
    }
    
    // Suma
    const addOperation = () => {
        setLastNumber()
        lastOperation.current = Operator.add
    }

    // Calcular sub resultados
    const calculatSubResult = () => {
        const [firstValue, operator, secondValue] = formula.split(' ')
        const num1 = Number(firstValue)
        const num2 = Number(secondValue)

        if ( isNaN(num2) ) return num1;

        switch (operator) {
            case Operator.add:
                return num1 + num2;

            case Operator.subtrack:
                return num1 - num2;
            
            case Operator.divide:
                return num1 / num2;
            
            case Operator.multiply:
                return num1 * num2;

            default:
                throw new Error(`Operation ${operator} not implemented`);
        
        }
    }

    // Calcular resultados
    const calcResult = () => {
        const result = calculatSubResult()
        setFormula(`${result}`)

        lastOperation.current = undefined
        setPrevNumber('0')
    }

    // Manejo de verificaciones
    const buildNumber = (numberString: string) => {
        
        // Verifcar si hay punto decimal
        if ( number.includes('.') && numberString === '.' ) return;

        // Otras verificaciones
        if ( number.startsWith('0') || number.startsWith('-0') ) {

            // Evaluar si comienza con punto decimal
            if ( numberString === '.') {
                return setNumber(number + numberString)
            }

            // Evaluar si es cero y no hay punto
            if ( numberString === '0' && number.includes('.') ) {
                return setNumber(number + numberString)
            }

            // Evaluar si es !== cero, no hay punto y es el primer número
            if ( numberString !== '0' && !number.includes('.') ) {
                return setNumber(numberString)
            }

            // Evitar mucho ceros iniciales (0000000.00)
            if ( numberString === '0' && !number.includes('.') ) return;
        }

        setNumber(number + numberString)
    }

    return {
        formula,
        number,
        prevNumber,
        buildNumber,
        clean,
        toggleSing,
        deleteLast,
        divideOperation,
        multiplyOperation,
        subtrackOperation,
        addOperation,
        calculatSubResult, 
        calcResult
    }
}