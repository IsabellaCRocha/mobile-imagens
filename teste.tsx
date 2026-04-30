import { Text, Image, View} from "react-native";

export default function Teste(){
    return (
        <View style={{flexDirection:"row",justifyContent:"space-around"}}>

           <Image 
            source={require("../assets/images/pinkiepie.png")}
                style={{height:500, width:500}}
             />

            <Image 
            source={require("../assets/images/applejack.png")}
                style={{height:500, width:500}}
             />

            <Image 
            source={require("../assets/images/rainbowdash.png")}
                style={{height:500, width:500}}
             />
        
        </View>

    );
}