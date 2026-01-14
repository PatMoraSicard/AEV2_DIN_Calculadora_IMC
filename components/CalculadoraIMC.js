import React, { Component } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
  Alert,
} from "react-native";

export default class CalculadoraIMC extends Component {
  constructor(props) {
    super(props);
    this.state = {
      peso: "",
      altura: "",
      imc: null,
      categoria: "",
      color: "#000000",
    };
  }

  // Función para calcular el IMC
  calcularIMC = () => {
    const { peso, altura } = this.state;

    // Validaciones
    if (!peso || !altura) {
      Alert.alert("Error", "Por favor, ingresa peso y altura");
      return;
    }

    const pesoNum = parseFloat(peso.replace(",", "."));
    const alturaNum = parseFloat(altura.replace(",", ".")) / 100; // Convertir cm a metros

    if (isNaN(pesoNum) || isNaN(alturaNum) || alturaNum <= 0) {
      Alert.alert("Error", "Valores inválidos. Usa números positivos.");
      return;
    }

    // Cálculo del IMC
    const imcCalculado = pesoNum / (alturaNum * alturaNum);

    // Determinar categoría y color
    let categoria = "";
    let color = "#000000";

    if (imcCalculado < 18.5) {
      categoria = "Peso insuficiente";
      color = "#2E7D32"; // Verde
    } else if (imcCalculado >= 18.5 && imcCalculado < 25) {
      categoria = "Normopeso";
      color = "#2E7D32"; // Verde
    } else if (imcCalculado >= 25 && imcCalculado < 27) {
      categoria = "Sobrepeso grado I";
      color = "#FF9800"; // Naranja
    } else if (imcCalculado >= 27 && imcCalculado < 30) {
      categoria = "Sobrepeso grado II (preobesidad)";
      color = "#FF9800"; // Naranja
    } else if (imcCalculado >= 30 && imcCalculado < 35) {
      categoria = "Obesidad tipo I";
      color = "#FF9800"; // Naranja
    } else if (imcCalculado >= 35 && imcCalculado < 40) {
      categoria = "Obesidad tipo II";
      color = "#FF9800"; // Naranja
    } else if (imcCalculado >= 40 && imcCalculado < 50) {
      categoria = "Obesidad tipo III (mórbida)";
      color = "#D32F2F"; // Rojo
    } else {
      categoria = "Obesidad tipo IV (extrema)";
      color = "#D32F2F"; // Rojo
    }

    // Actualizar estado
    this.setState({
      imc: imcCalculado.toFixed(2),
      categoria: categoria,
      color: color,
    });

    
  };

  render() {
    const { peso, altura, imc, categoria, color } = this.state;

    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Calculadora IMC</Text>

        <View style={styles.formContainer}>
          <Text style={styles.label1}> Datos</Text>
          <Text style={styles.label2}>Peso</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: 70"
            keyboardType="numeric"
            value={peso}
            onChangeText={(text) => this.setState({ peso: text })}
          />
          
          <Text style={styles.label2}>Altura</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej: 175"
            keyboardType="numeric"
            value={altura}
            onChangeText={(text) => this.setState({ altura: text })}
          />

          <View style={styles.botonesContainer}>
            <TouchableOpacity
              style={[styles.boton, styles.botonCalcular]}
              onPress={this.calcularIMC}
            >
              <Text style={styles.botonTexto}>Calcular IMC</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.resultadoContainer}>
            <Text style={styles.resultadoTitulo}>Resultado</Text>
            <Text style={[styles.categoriaTexto, { color: color }]}>
              {categoria}
            </Text>
          </View>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 30,
    paddingTop: 20,
    justifyContent: "flex-start",
    backgroundColor: "#6607a5",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "red",
  },
  formContainer: {
    height: 500,
    width: 425,
    padding: 20,
    backgroundColor: "#fff",
    marginBottom: 20,
  },
  label1: {
    fontSize: 24,
    color: "red",
  },
  label2: {
    fontSize: 16,
    marginBottom: 5,
    color: "blue",
  },
  input: {
    height: 50,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,    
    color:'blue',
    borderBottomWidth: 1,
    borderBottomColor:'blue',

  },
  botonesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',     
  },
  boton: {
    flex: 1,
    height: 50,      
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  botonCalcular: {    
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "blue",
  },

  botonTexto: {
    color: "blue",
    fontSize: 16,
    fontWeight: "bold",
  },
  resultadoContainer: {
    backgroundColor: "#fff",
    padding: 10,
    marginTop: 5,
    marginBottom: 20,
  },
  resultadoTitulo: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  
});
