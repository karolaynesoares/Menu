import { NavigationContainer} from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";

const drawer = createDrawerNavigator();

function App() {
  return (
    <NavigationContainer>
      <DragEvent.Screen name="TelaInicio" component={TelaInicio} />
      <drawer.screen name= "TelaSobre" component={TelaSobre} />
      <DrawerActions.Screen name="TelaContato" component={TelaContato} />
    </NavigationContainer>
  )

}

export default App;