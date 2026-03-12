import React, { Component } from 'react';
import { View, Text, Image, Button, StyleSheet } from 'react-native';


class App extends Component {

   render() {
    return (
      <View style={{flex:1}}>
          <View style={styles.visor}>
            <Text style={{color:'white', fontSize: 70}}>0</Text>
          </View>

          <View style={styles.corpo}>
            <View style={styles.linha}>
             <View style={styles.botao}>
                <Button title='7' color="darkgrey"/>
              </View>
              <View style={styles.botao}>
                <Button title='8' color="darkgrey"/>
              </View>
              <View style={styles.botao}>
                <Button title='9' color="darkgrey"/>
              </View>
              <View style={styles.botao}>
                <Button title='x' color="orange"/>
              </View>
            </View>
            <View style={styles.linha}>
              <View style={styles.botao}>
                <Button title='7'color="darkgrey"/>
              </View>
              <View style={styles.botao}>
                <Button title='8'color="darkgrey"/>
              </View>
              <View style={styles.botao}>
                <Button title='9'color="darkgrey"/>
              </View>
              <View style={styles.botao}>
                <Button title='x'color="orange"/></View>
            </View>
            <View style={styles.linha}>
              <View style={styles.botao}>
                <Button title='4'color="darkgrey"/>
              </View>
              <View style={styles.botao}>
                <Button title='5'color="darkgrey"/>
              </View>
              <View style={styles.botao}>
                <Button title='6'color="darkgrey"/>
              </View>
              <View style={styles.botao}>
                <Button title='-'color="orange"/></View>
            </View>
            <View style={styles.linha}>
              <View style={styles.botao}>
                <Button title='1'color="darkgrey"/>
              </View>
              <View style={styles.botao}>
                <Button title='2'color="darkgrey"/>
              </View>
              <View style={styles.botao}>
                <Button title='3'color="darkgrey"/>
              </View>
              <View style={styles.botao}>
                <Button title='+'color="orange"/>
              </View>           
            </View>
            <View style={styles.linha}>
              <View style={styles.botao}>
                <Button title='0'color="darkgrey"/>
              </View>  
              <View style={styles.botao}>
                <Button title=','color="darkgrey"/>
              </View>  
              <View style={styles.botao}>
                <Button title='#'color="orange"/>
              </View>           
            </View>
          </View>
      </View>
    );
  }

}

const styles = StyleSheet.create({
  linha: {
    flex: 1,
    flexDirection: "row"
    },
  botao:{
    flex: 1,
    margin: 5
  },
  visor: {
    alignItems:"flex-end", justifyContent: "flex-end", backgroundColor: "black", flex: 0.2, padding: 10
  },
  corpo:{
    backgroundColor: "black",
    flex: 0.8
  }
})

export default App;