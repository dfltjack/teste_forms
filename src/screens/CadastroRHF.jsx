import React, { useState } from "react";
import { 
    Text, TextInput, Button, Alert, ScrollView, KeyboardAvoidingView, Keyboard, Platform, TouchableWithoutFeedback, TouchableOpacity 
} from "react-native";
import { useForm, Controller } from "react-hook-form";

export default function CadastroRHF() {
    const { control, handleSubmit, formState: { 
        errors, isSubmitting 
    }, reset } = useForm({
        defaultValues: {
            Nome: "", CPF: "", Email: "", DataNascimento: "", Cargo: ""}
    , mode: "onBlur"});

    async function onSubmit(data) {        
        try {
            
            console.log('payload',payload);            
  
            // logs pra debug
            console.log("Status da API:", resp.status);
            console.log("Resposta da API (raw):", text);
  
            // tenta parsear como JSON (se for válido)
            try {
                const json = JSON.parse(text);
                console.log("Resposta da API (JSON):", json);
            } catch {
                console.log("Resposta não é JSON válido.");
            }
  
            if (!resp.ok) {
                throw new Error(`Erro ${resp.status}: ${text}`);
            }
  
            Alert.alert("Sucesso", "Funcionário cadastrado!");
             
        } catch (err) {
            console.error("Erro no fetch:", err);
            Alert.alert("Erro ao salvar", String(err.message || err));
        } 
    }

    return (
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1, marginTop: 60 }}>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <ScrollView contentContainerStyle={{ padding: 20, gap: 14 }}>
                    <Text>Nome</Text>
                    <Controller
                        control={control}
                        name="Nome"
                        rules={{required: "O nome é obrigatório"}}
                        render={({field : {onchange, onblur, value}})  => (
                            <TextInput
                                value={value}
                                onChangeText={onchange}
                                onBlur={onblur}
                                placeholder='Nome completo'
                                style={{ borderWidth: 1, padding: 10, borderRadius: 8 }}
                            />                          
                        )}
                    />
                    {errors.Nome  && <Text style={{color: 'red'}}>{errors.Nome.message}</Text>}
                    <Text>CPF</Text>
                    <Controller 
                        control={control}
                        name="CPF"
                        rules={{
                            required: "O CPF é obrigatório",
                            validate: v => validarCPF(v) || "CPF inválido"         
                        }}
                        render = {({ onchange, onblur, value }) => (
                            <TextInput
                                value={value}
                                onChangeText={onchange}
                                onBlur={onblur}
                                placeholder='Somente números'
                                keyboardType='numeric'
                                style={{ borderWidth: 1, padding: 10, borderRadius: 8 }}
                            />
                        )}
                    />
                    {errors.CPF  && <Text style={{color: 'red'}}>{errors.CPF.message}</Text>}
                    <Text>Email</Text>
                    <Controller
                        control={control}
                        name="Email"
                        rules={{
                            required: "O email é obrigatório",
                            pattern: { value: /^\S+@\S+\.\S+$/, message: "Email inválido" }
                        }}
                        render = {({ onchange, onblur, value }) => (
                            <TextInput
                                value={value}
                                onChangeText={onchange}
                                onBlur={onblur}
                                autoCapitalize="none"
                                keyboardType="email-address"
                                placeholder='seuemail@example.com'
                                style={{ borderWidth: 1, padding: 10, borderRadius: 8 }}
                            />
                        )}
                    />
                    {errors.Email  && <Text style={{color: 'red'}}>{errors.Email.message}</Text>}
                    <Text>Data de Nascimento</Text>
                    <Controller 
                        control={control}
                        name="DataNascimento"
                        rules={{
                            required: "A data de nascimento é obrigatória",
                        }}
                        render = {({ onchange, onblur, value }) => (
                            <TextInput
                                value={value}
                                onChangeText={onchange}
                                onBlur={onblur}
                                placeholder='yyyy-MM-dd'
                                style={{ borderWidth: 1, padding: 10, borderRadius: 8 }}
                            />
                        )}
                    />
                    {errors.DataNascimento  && <Text style={{color: 'red'}}>{errors.DataNascimento.message}</Text>}
                    <Text>Cargo</Text>
                    <Controller
                        control={control}
                        name="Cargo"
                        rules={{required: "O Cargo é obrigatório"}}
                        render={({field : {onchange, onblur, value}})  => (
                            <TextInput
                                value={value}
                                onChangeText={onchange}
                                onBlur={onblur}
                                placeholder='Cargo'
                                style={{ borderWidth: 1, padding: 10, borderRadius: 8 }}
                            />                          
                        )}
                    />
                    {errors.Cargo  && <Text style={{color: 'red'}}>{errors.Cargo.message}</Text>}
                </ScrollView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    );
}