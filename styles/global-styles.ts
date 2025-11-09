import { Colors, Fonts } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const globalStyle = StyleSheet.create({
    background: {
        flex: 1,
        backgroundColor: Colors.background
    },
    calculatorContainer: {
        flex: 1,
        justifyContent: 'flex-end',
        paddingBottom: 20
    },
    mainResults: {
        color: Colors.textPrimary,
        fontSize: 70,
        textAlign: 'right',
        fontWeight: '400',
    },
    subResult: {
        color: Colors.textSecondary,
        fontSize: 40,
        fontWeight: '300',
        textAlign: 'right'
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 18,
        marginHorizontal: 10
    },
    button: {
        height: 65,
        width: 65,
        backgroundColor: Colors.darkGray,
        borderRadius: 100,
        justifyContent: 'center',
        marginHorizontal: 10
    },
    buttonText: {
        textAlign: 'center',
        padding: 10,
        fontSize: 30,
        color: Colors.textPrimary,
        fontWeight: '300',
        fontFamily: Fonts.mono
    },
    margin: {
        marginBottom: 10
    }
})