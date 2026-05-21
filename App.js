//Importação para o menu lateral funcionar
import 'react-native-gesture-handler';

//Importar o container da navegação
//ele controla todas as telas do app
import { NavigationContainer } from '@react-navigation/native';

// importar o menu lateral (drawer)
import { createDrawerNavigator } from '@react-navigation/drawer';

//Importar as telas
import Jogador1 from './components/Jogador1';
import Jogador2 from './components/Jogador2';

//Cria o Drawer 
const Drawer = createDrawerNavigator();

//componente principal do app
export default function APP(){
  //O que esta dentro do return aparece na tela

  return (
    // Container principal da navegação
    <NavigationContainer>
      {/* menu lateral */}
      <Drawer.Navigator>
        <Drawer.Screen
         // nome que aparece no menu
         name= "Modo solo"
         // componente que será aberto
         component={Jogador1}
        />

        <Drawer.Screen
         // nome que aparece no menu
         name= "Modo multiplayer: Dois Jogadores"
         // componente que será aberto
         component= {Jogador1}
         component={Jogador2}
        />

        {/*  Tela do Jogador1 */}
      </Drawer.Navigator>
    </NavigationContainer>

  );
}

