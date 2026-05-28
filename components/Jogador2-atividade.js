//Importa o React e o useState
//useState serve para criar valores que podem mudar na tela
import React, { useState } from "react";

//Importa componentes nativos do react native
import {
  View, //caixa / área da tela
  Text, //textos
  Button, //botão
  StyleSheet, //estilos
  TouchableOpacity, //botão customizável
} from "react-native-web";

export default function Jogador1 (){
  const [pontos1, setPontos1] = useState(0);
  // Função para aumentar 1 ponto

  function aumentar() {
    //pega o valor auto e soma +1
    setPontos1 (pontos1 + 1);
  }

  // Função para diminuir 1 ponto
  function diminuir() {
    //pega o valor atual e subtrai -1
    setPontos1 (pontos1 - 1);
  }

  //Os pontos não podem ficar abaixo de 0
       if (pontos1 < 0) {
        setPontos1(0);
  }

  //Função para resetar o contador
  function resetar() {
    setPontos1(0)
  }

  //tudo que esta no RETURN aparece na tela
  return (
    //View principal do APP
    //Plyer1
    <View style={styles.container1}>
      {/* Título do APP */}
      <Text style={styles.titulo1}>
        🎮Contador Gamer
      </Text>

      {/* Mostra o valor dos pontos */}
      <Text style={styles.pontos1}>{pontos1}</Text>

      {/* área dos botões +1 e -1 */}
      <View style={styles.areaBotoes1}>
        <TouchableOpacity
          onPress={aumentar}
          style={styles.botao1}>
          <Text style={styles.textoBotao1}>+1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={diminuir}
          style={styles.botao1}>
          <Text style={styles.textoBotao1}>-1</Text>
        </TouchableOpacity>

      </View>

      <TouchableOpacity
        onPress={resetar}
        style={styles.botaoReset1}>
        <Text style={styles.textoBotao1}>Resetar</Text>
      </TouchableOpacity>

    </View>
  );
}

//Componentes principal APP
export default function Jogador2() {
  // Cria uma estado (variavel php) chamado "pontos"
  // pontos = valor atual
  // setPontos = função para alterar o valor
  // 0 = valor inicial

  const [pontos2, setPontos2] = useState(0);
  // Função para aumentar 1 ponto

  function aumentar() {
    //pega o valor auto e soma +1
    setPontos2(pontos2 + 1);
  }

  // Função para diminuir 1 ponto
  function diminuir() {
    //pega o valor atual e subtrai -1
    setPontos2(pontos2 - 1);
  }

  //Os pontos não podem ficar abaixo de 0
       if (pontos2 < 0) {
        setPontos2(0);
  }

  //Função para resetar o contador
  function resetar() {
    setPontos2(0)
  }

  //tudo que esta no RETURN aparece na tela
  return (
    //View principal do APP
    //Plyer1
    <View style={styles.container2}>
      {/* Título do APP */}
      <Text style={styles.titulo2}>
        🎮Contador Gamer
      </Text>

      {/* Mostra o valor dos pontos */}
      <Text style={styles.pontos2}>{pontos2}</Text>

      {/* área dos botões +1 e -1 */}
      <View style={styles.areaBotoes2}>
        <TouchableOpacity
          onPress={aumentar}
          style={styles.botao2}>
          <Text style={styles.textoBotao2}>+1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={diminuir}
          style={styles.botao2}>
          <Text style={styles.textoBotao2}>-1</Text>
        </TouchableOpacity>

      </View>

      <TouchableOpacity
        onPress={resetar}
        style={styles.botaoReset2}>
        <Text style={styles.textoBotao2}>Resetar</Text>
      </TouchableOpacity>
          
    </View>
  );
}

// ÁREA DE ESTILOS DO APP
const styles = StyleSheet.create({

  // ESTILO DA TELA PRINCIPAL
  container1: {
    flex: 1, //OcUPA A TELA TODA
    flexDirection: 'row',
    backgroundColor: '#5a5cb6ff', //COR DE FUNDO
    alignItems: 'center', //CENTRALIZA HORIZONTALMENTE
    justifyContent: 'center', //CENTRALIZA VERTICALMENTE
    padding: 20, //ESPACAMENTO INTERNO
  },

    // ESTILO DA TELA PRINCIPAL
  container2: {
    flex: 1, //OcUPA A TELA TODA
    flexDirection: 'row',
    backgroundColor: '#5a5cb6ff', //COR DE FUNDO
    alignItems: 'center', //CENTRALIZA HORIZONTALMENTE
    justifyContent: 'center', //CENTRALIZA VERTICALMENTE
    padding: 20, //ESPACAMENTO INTERNO
  },

  //ESTILO DO TÍTULO
  titulo1: {
    fontSize: 32, //TAMANHO DA FONTE
    color: '#0a0057ff', //COR DO TEXTO
    fontWeight: 'bold', //TEXTO EM NEGRITO
    marginBottom: 30, //ESPAÇO ABAIXO
  },

    //ESTILO DO TÍTULO
  titulo2: {
    fontSize: 32, //TAMANHO DA FONTE
   color: '#0a0057ff', //COR DO TEXTO
    fontWeight: 'bold', //TEXTO EM NEGRITO
    marginBottom: 30, //ESPAÇO ABAIXO
  },

  //ESTILO DOS PONTOS
  pontos1: {
     flexDirection: 'column',
    fontSize: 80, //TAMANHO GIGANTE
    color: '#ffffff', //COR BRANCA
    marginBottom: 40, //ESPAÇO ABAIXO
    fontWeight: 'bold', //NEGRITO
  },

    //ESTILO DOS PONTOS
  pontos2: {
     flexDirection: 'column-reverse',
    fontSize: 80, //TAMANHO GIGANTE
    color: '#ffffff', //COR BRANCA
    marginBottom: 40, //ESPAÇO ABAIXO
    fontWeight: 'bold', //NEGRITO
  },


  //ÁREA DOS BOTÕES
  areaBotoes1: {
    flexDirection: 'row-reverse', //DEIXA UM BOTÃO AO LADO
    marginBottom: 20, //ESPAÇO ABAIXO
  },

   //ÁREA DOS BOTÕES
  areaBotoes2: {
    flexDirection: 'row', //DEIXA UM BOTÃO AO LADO
    marginBottom: 20, //ESPAÇO ABAIXO
  },

  //ESTILO DOS BOTÕES +1 E -1
  botao1: {
    backgroundColor: '#06bf69ff', //COR DO BOTÃO
    paddingVertical: 15, //ESPAÇAMENTO VERTICAL
    paddingHorizontal: 30, //ESPAÇAMENTO HORIZONTAL
    borderRadius: 12, //ARREDONDAS AS BORDAS
    marginHorizontal: 10, //ESPAÇO ENTRE BOTÕES
  },

    //ESTILO DOS BOTÕES +1 E -1
  botao2: {
    backgroundColor: '#06bf69ff', //COR DO BOTÃO
    paddingVertical: 15, //ESPAÇAMENTO VERTICAL
    paddingHorizontal: 30, //ESPAÇAMENTO HORIZONTAL
    borderRadius: 12, //ARREDONDAS AS BORDAS
    marginHorizontal: 10, //ESPAÇO ENTRE BOTÕES
  },


  //ESTILO DO BOTÃO RESETAR
  botaoReset1: {
    backgroundColor: '#ff4238ff', //COR VERMELHA
    paddingVertical: 15, //ESPAÇAMENTO VERTICAL
    paddingHorizontal: 40, //ESPAÇAMENTO HORIZONTAL
    borderRadius: 12, //BORDAS ARREDONDADAS
  },

    //ESTILO DO BOTÃO RESETAR
  botaoReset2: {
    backgroundColor: '#ff4238ff', //COR VERMELHA
    paddingVertical: 15, //ESPAÇAMENTO VERTICAL
    paddingHorizontal: 40, //ESPAÇAMENTO HORIZONTAL
    borderRadius: 12, //BORDAS ARREDONDADAS
  },

  //ESTILO DO TEXTO DOS BOTÕES
  textoBotao1: {
    fontSize: 22, //TAMANHO DA LETRA
    color: '#000', //COR DO TEXTO
    fontWeight: 'bold', //NEGRITO
  },

  
  //ESTILO DO TEXTO DOS BOTÕES
  textoBotao2: {
    fontSize: 22, //TAMANHO DA LETRA
    color: '#000', //COR DO TEXTO
    fontWeight: 'bold', //NEGRITO
  },

});