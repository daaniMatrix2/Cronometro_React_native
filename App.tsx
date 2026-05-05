import React, { Component } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,  
  TouchableOpacity
  } from 'react-native';

class App extends Component{

  constructor(props){
    super(props);
    this.state = {
      numero: 0, 
      botao: 'Play',
      ultimo: null
    };
    this.timer = null;
    this.play = this.play.bind(this);
    this.clear = this.clear.bind(this); // bind para que o this funcione corretamente dentro dos métodos
  }

  play() {
    if(this.state.botao === 'Pause'){
        this.setState({ botao: 'Play' });
      }
    if(this.timer !== null){
      clearInterval(this.timer);
      this.timer = null;
    }
    else{
      // lógica para o botão play
      this.timer = setInterval(() => {
        this.setState({ numero: this.state.numero + 0.1 });
      }, 100); 
      if(this.state.botao === 'Play'){
        this.setState({ botao: 'Pause' });
      }
    }
    
  }

  clear() {
    // lógica para o botão clear
    if(this.timer !== null){
      clearInterval(this.timer);
      this.timer = null;
    }
    this.setState({ numero: 0, botao: 'Play', ultimo: this.state.numero });
  }



      render(){
        return(
          <View style={styles.container}>
            <Image
              source={require('./src/cronometro.png')}
              style={styles.cronometro}
            />
            <Text style={styles.timer}> {this.state.numero.toFixed(2)}</Text>

            <View style={styles.btnArea}>
              <TouchableOpacity style={styles.botao} onPress={() => this.play()}  >
                <Text style={styles.botaoText}>{this.state.botao}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.botao} onPress={() => this.clear()}>
                <Text style={styles.botaoText}>Clear</Text>
              </TouchableOpacity>
              
              
            </View>
            <View style={styles.ultimos}>
              <Text style={styles.ultimoTempo}>Últimos Tempo:
                {this.state.ultimo?.toFixed(2)} s
              </Text>
              
            </View>
          </View>
        );
      }

      
}
const styles = StyleSheet.create({
        container: {
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#00aeef',
        },
        btnArea: {
          flexDirection: 'row',
          justifyContent: 'space-around',
          alignItems: 'center',
          marginTop: 40,
        },
        botao: {
          backgroundColor: '#000',
          padding: 10,
          borderRadius: 10,
          margin:17,
          
        },
        botaoText: {
          color: '#fff',
          fontSize: 20,
          height:50,
          width:100,
          textAlign:'center',
          lineHeight:50
          
        },
        cronometro: {
          width: 250,
          height: 250,
        },
        timer: {
          fontSize: 60,
          fontWeight: 'bold',
          color: '#000',
        },
        ultimos: {
          marginTop: 40,
        },
        ultimoTempo: {
          fontSize: 20,
          fontWeight: 'bold',
          color: '#000',
        },
      });

export default App;

