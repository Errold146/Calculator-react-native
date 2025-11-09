import * as Haptics from 'expo-haptics'
import { Pressable, Text } from 'react-native'

import { Colors } from '@/constants/theme'
import { globalStyle } from '@/styles/global-styles'

interface Props {
    label: string
    color?: string
    blackText?: boolean
    doubleSize?: boolean
    onPress: () => void
}

export default function CalculatorBotton({ 
    label, 
    color = Colors.darkGray, 
    blackText = false, 
    doubleSize = false,
    onPress 
}: Props) {
    return (
        <Pressable 
            style={({pressed}) => ({
                ...globalStyle.button,
                backgroundColor: color,
                opacity: pressed ? 0.7 : 1,
                width: doubleSize ? 150 : 65
            })}
            onPress={() => { 
                Haptics.selectionAsync() 
                onPress() 
            }}
        >
            <Text 
                style={{
                    ...globalStyle.buttonText,
                    color: blackText ? Colors.background : Colors.textPrimary
                }}
            >
                { label }
            </Text>
        </Pressable>
    )
}