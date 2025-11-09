import CalculatorBotton from '@/components/CalculatorBotton'
import ThemeText from '@/components/ThemeText'
import { Colors } from '@/constants/theme'
import { useCalculator } from '@/hooks/useCalculator'
import { globalStyle } from '@/styles/global-styles'
import { View } from 'react-native'

export default function CalculatorApp() {

    const { 
        formula, buildNumber, clean, toggleSing, deleteLast, prevNumber, divideOperation, multiplyOperation, subtrackOperation, addOperation, calcResult 
    } = useCalculator()

    return (
        <View
            style={[
                globalStyle.calculatorContainer,
                globalStyle.margin
            ]}
        >
            {/* Resultados */}
            <View
                style={{ paddingHorizontal: 30, marginBottom: 20 }}
            >
                <ThemeText variant='h1'>{formula}</ThemeText>
                {
                    formula === prevNumber ? (
                        <ThemeText variant='h2'> </ThemeText>
                    ) : (
                        <ThemeText variant='h2'>{prevNumber}</ThemeText>
                    )
                }
            </View>

            {/* Botones */}
            <View 
                style={globalStyle.row}
            >
                <CalculatorBotton 
                    label='C' 
                    blackText 
                    onPress={clean}
                    color={Colors.lightGray}
                />
                <CalculatorBotton 
                    label='+/-' 
                    blackText 
                    onPress={toggleSing}
                    color={Colors.lightGray}
                />
                <CalculatorBotton 
                    label='del' 
                    blackText 
                    onPress={deleteLast}
                    color={Colors.lightGray}
                />
                <CalculatorBotton 
                    label='÷' 
                    onPress={divideOperation}
                    color={Colors.orange}
                />
            </View>

            <View 
                style={globalStyle.row}
            >
                <CalculatorBotton 
                    label='7' 
                    onPress={() => buildNumber('7')}
                />
                <CalculatorBotton 
                    label='8' 
                    onPress={() => buildNumber('8')}
                />
                <CalculatorBotton 
                    label='9' 
                    onPress={() => buildNumber('9')}
                />
                <CalculatorBotton 
                    label='x' 
                    onPress={multiplyOperation}
                    color={Colors.orange}
                />
            </View>
            
            <View 
                style={globalStyle.row}
            >
                <CalculatorBotton 
                    label='4' 
                    onPress={() => buildNumber('4')}
                />
                <CalculatorBotton 
                    label='5' 
                    onPress={() => buildNumber('5')}
                />
                <CalculatorBotton 
                    label='6' 
                    onPress={() => buildNumber('6')}
                />
                <CalculatorBotton 
                    label='-' 
                    onPress={subtrackOperation}
                    color={Colors.orange}
                />
            </View>
            
            <View 
                style={globalStyle.row}
            >
                <CalculatorBotton 
                    label='1' 
                    onPress={() => buildNumber('1')}
                />
                <CalculatorBotton 
                    label='2' 
                    onPress={() => buildNumber('2')}
                />
                <CalculatorBotton 
                    label='3' 
                    onPress={() => buildNumber('3')}
                />
                <CalculatorBotton 
                    label='+' 
                    onPress={addOperation}
                    color={Colors.orange}
                />
            </View>
            
            <View 
                style={globalStyle.row}
            >
                <CalculatorBotton 
                    label='0' 
                    doubleSize
                    onPress={() => buildNumber('0')}
                />
                <CalculatorBotton 
                    label='.' 
                    onPress={() => buildNumber('.')}
                />
                <CalculatorBotton 
                    label='=' 
                    onPress={calcResult}
                    color={Colors.orange}
                />
            </View>
        </View>
    )
}