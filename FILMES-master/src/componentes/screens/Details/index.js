import {View, Text, Image, TouchableOpacity, StyleSheet } from "react-native"
import { useRoute } from "@react-navigation/native";
import { ImageBackground } from "react-native-web";


export default function Detalhes(){
    const route = useRoute();
    return(
        <View style={styles.box}>
            <View style={styles.container}>
            
                <Image style={{width:300, height: 300, marginLeft: 50, marginTop: 30, alignItems: "center", borderRadius: 8 }} source={{uri: route.params.img}} />
                <Text style={styles.textinho}> {route.params.titulo} </Text>
                <Text style={styles.notinha}> {route.params.nota}</Text>
                <Text style={styles.restinho}> {route.params.descricao}</Text>
                
                
            </View>
        </View>    
    ) 
}

    const styles = StyleSheet.create ({
        box:{
            backgroundColor:'#1C1C2D',
            height:900,
        },
        container:{
          backgroundColor:'#5a6a9944', 
          borderRadius:20,
          margin: 30,
          
        },

        textinho:{
            fontSize:27,
            textAlign:'center',
        },
        notinha:{
            fontSize:15,
            textAlign:'center',
            
        },
        restinho:{
            padding:25,
            fontSize: 15,
        }
    })