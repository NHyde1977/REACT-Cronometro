import { Component } from "react";
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1, // Ocupa o ecrã inteiro
        backgroundColor: '#000',
    },
    visor: {
        flex: 2, // Área do visor,  20%
        backgroundColor: '#000',
        justifyContent: 'flex-end', // Alinha o texto na base do visor
        alignItems: 'flex-end',// Alinha o texto à direita
        padding: 20,
    },
    textoVisor: {
        color: '#fff',
        fontSize: 70,
        fontWeight: '300',
    },
    teclado: {
        flex: 8, // Área dos botões, 80%
        backgroundColor: 'gray'
    },

    botao: {
        flex: 1, // Cada botão ocupa o mesmo espaço na linha
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 0.5,
        borderColor: '#333',
        backgroundColor: '#333',
    },
    botaoOperacao: {
        backgroundColor: '#f09a36', // Cor laranja para operações
    },
    botaoAuxiliar: {
        backgroundColor: '#a5a5a5', // Cor cinza claro para topo
    },
    textoBotao: {
        color: '#fff',
        fontSize: 25,
    },
    linha: {
        flex: 1,
        flexDirection: 'row'
    }
});

export default styles;
