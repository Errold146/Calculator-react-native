import { Colors, Fonts } from '@/constants/theme'
import { globalStyle } from '@/styles/global-styles'
import { Text, type TextProps } from 'react-native'

interface Props extends TextProps {
    variant?: 'h1' | 'h2'
}

const ThemeText = ({ children, variant = 'h1', ...rest }: Props) => {
    return (
        <Text
            style={[
                { color: Colors.textPrimary, fontFamily: Fonts.mono},
                variant === 'h1' ? globalStyle.mainResults : globalStyle.subResult,
            ]}
            numberOfLines={1}
            adjustsFontSizeToFit
            {...rest}
        >
            {children}
        </Text>
    )
}

export default ThemeText