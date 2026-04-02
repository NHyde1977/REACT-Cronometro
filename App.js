import React, { Component } from 'react';
import { View, Text, StyleSheet, Button, Image, TouchableOpacity } from 'react-native';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      numero: 0,
      botaoVai: 'VAI',
      ultimo: null
    }
    this.timer = null;
    this.vai = this.vai.bind(this);
    this.limpa = this.limpa.bind(this);
  }
  vai() {
    if (this.timer != null) { // timer está girando
      // Para o timer
      clearInterval(this.timer);
      this.timer = null; // reseta a variavel de controle
      this.setState({ botaoVai: 'VAI' })
    } else {
      // incrementa o state em passos de 0.1 (100 ms) 
      // atribui o resultado do setInterval() a variavel "timer"
      this.timer = setInterval(() => {
        this.setState({ numero: this.state.numero + 0.1 })
      }, 100);
      this.setState({ botaoVai: 'PARAR' })
    }
  }
  limpa() {
    if (this.timer != null) { // timer está girando
      // Para o timer
      clearInterval(this.timer);
      this.timer = null; // reseta a variavel de controle
    }
    this.setState({
      ultimo: this.state.numero,
      botaoVai: 'VAI',
      numero: 0
    })

  }
  render() {
    return (
      <View style={styles.container}>
        <Image
          source={require('./assets/crono.png')}
          style={styles.cronometro}
        />

        <Text style={styles.timer}>
        {this.state.numero.toFixed(2)}</Text>
        <View style={styles.btnArea}>
          <TouchableOpacity style={styles.btn} onPress={this.vai}>
            <Text style={styles.btnTexto}>VAI</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btn} onPress={this.limpa}>
            <Text style={styles.btnTexto}>LIMPA</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.utlArea}>
          <Text style={styles.ultTxt}>
            {this.state.ultimo > 0 ? 'Último tempo: ' + this.state.ultimo.toFixed(2): ''}
          </Text>
        </View>
      </View>
    );
  }
}

   const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 50,
      backgroundColor: 'blue',
      alignItems: 'center',
      justifyContent: 'center'
    },
    cronometro: {
      width: 250,
      height: 250,
    },
    timer: {
      fontSize: 55,
      fontWeight: 'bold',
      color: '#fff',
      marginTop: -150
    },
    btnArea: {
      flexDirection: "row",
      marginTop: 70,
      height: 40
    },
    btn: {
      flex: 1,
      alignItems: 'center',
      justifyContent: "center",
      backgroundColor: "#FFF",
      height: 40,
      margin: 17,
      borderRadius: 9
    },
    btnTexto: {
      fontSize: 20,
      fontWeight: 'bold',
      color: '#00aeef'
    },
    ultTxt: {
      fontSize: 25,
      fontStyle: 'italic',
      color: '#FFF'
    }
  })


export default App;
