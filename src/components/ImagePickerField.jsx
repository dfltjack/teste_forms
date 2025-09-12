import React from "react";
import {View, Text, Image, Button} from "react-native";
import * as ImagePicker from "expo-image-picker";

export default function ImagePickerField ({label = "Foto", value, onChange}) => {
    async function pickFromGallery() {
        const r = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 0.8,
            allowsEditing: true,
        });
        if (!r.canceled && r.assets.length) onChange(r.assets[0].uri);      
    }
    async function pickFromCamera() {
        const r = await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 0.8,
            allowsEditing: true,
        });
        if (!r.canceled && r.assets.length) onChange(r.assets[0].uri);
    }

    return(
        <View style={{gap: 9}}>
            <Text>{label}</Text>
            {value ? <Image source={{uri: value}} style={{width: 120, height: 120, borderRadius: 8}} />
            : <View style={{width: 120, height: 10, borderWidth: 1, borderBlockColor: "#ccc", borderRadius: 8, alignItems: "center", justifyContent: "center"}}
                <Text>Sem Foto</Text>
            </View>
            }
            <Button title="Escolher da galeria" onPress={pickFromGallery} />
            <View style={{height: 10}} />
            <Button title="Tirar foto" onPress={pickFromCamera} />
        </View>
    )
}