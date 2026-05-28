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

//Componentes principal APP
export default function Jogador1() {
  // Cria uma estado (variavel php) chamado "pontos"
  // pontos = valor atual
  // setPontos = função para alterar o valor
  // 0 = valor inicial

  const [pontos, setPontos] = useState(0);
  // Função para aumentar 1 ponto

  function aumentar() {
    //pega o valor auto e soma +1
    setPontos(pontos + 1);
  }

  // Função para diminuir 1 ponto
  function diminuir() {
    //pega o valor atual e subtrai -1
    setPontos(pontos - 1);
  }

  //Os pontos não podem ficar abaixo de 0
       if (pontos < 0) {
        setPontos(0);
  }

  //Função para resetar o contador
  function resetar() {
    setPontos(0)
  }

  //tudo que esta no RETURN aparece na tela
  return (
    //View principal do APP
    <View style={styles.container}>
      {/* Título do APP */}
      <Text style={styles.titulo}>
        🎮Contador Gamer
      </Text>

      {/* Mostra o valor dos pontos */}
      <Text style={styles.pontos}>{pontos}</Text>

      {/* área dos botões +1 e -1 */}
      <View style={styles.areaBotoes}>
        <TouchableOpacity
          onPress={aumentar}
          style={styles.botao}>
          <Text style={styles.textoBotao}>+1</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={diminuir}
          style={styles.botao}>
          <Text style={styles.textoBotao}>-1</Text>
        </TouchableOpacity>

      </View>

      <TouchableOpacity
        onPress={resetar}
        style={styles.botaoReset}>
        <Text style={styles.textoBotao}>Resetar</Text>
      </TouchableOpacity>

    </View>
  );
}

// ÁREA DE ESTILOS DO APP
const styles = StyleSheet.create({

  // ESTILO DA TELA PRINCIPAL
  container: {
    flex: 1, //OUPA A TELA TODA
    backgroundColor: '#fcb4b4ff',//COR DE FUNDO
    alignItems: 'center', //CENTRALIZA HORIZONTALMENTE
    justifyContent: 'center', //CENTRALIZA VERTICALMENTE
    padding: 20, //ESPACAMENTO INTERNO
  },

  //ESTILO DO TÍTULO
  titulo: {
    fontSize: 32, //TAMANHO DA FONTE
    color: '#d10363ff', //COR DO TEXTO
    fontWeight: 'bold', //TEXTO EM NEGRITO
    marginBottom: 30, //ESPAÇO ABAIXO
  },

  //ESTILO DOS PONTOS
  pontos: {
    fontSize: 80, //TAMANHO GIGANTE
    color: '#ffffff', //COR BRANCA
    marginBottom: 40, //ESPAÇO ABAIXO
    fontWeight: 'bold', //NEGRITO
  },

  //ÁREA DOS BOTÕES
  areaBotoes: {
    flexDirection: 'row', //DEIXA UM BOTÃO AO LADO
    marginBottom: 20, //ESPAÇO ABAIXO
  },

  //ESTILO DOS BOTÕES +1 E -1
  botao: {
    backgroundColor: '#acf865ff', //COR DO BOTÃO
    paddingVertical: 15, //ESPAÇAMENTO VERTICAL
    paddingHorizontal: 30, //ESPAÇAMENTO HORIZONTAL
    borderRadius: 12, //ARREDONDAS AS BORDAS
    marginHorizontal: 10, //ESPAÇO ENTRE BOTÕES
  },

  //ESTILO DO BOTÃO RESETAR
  botaoReset: {
    backgroundColor: '#ff3030ff', //COR VERMELHA
    paddingVertical: 15, //ESPAÇAMENTO VERTICAL
    paddingHorizontal: 40, //ESPAÇAMENTO HORIZONTAL
    borderRadius: 12, //BORDAS ARREDONDADAS
  },

  //ESTILO DO TEXTO DOS BOTÕES
  textoBotao: {
    fontSize: 22, //TAMANHO DA LETRA
    color: '#550505ff', //COR DO TEXTO
    fontWeight: 'bold', //NEGRITO
  },

});