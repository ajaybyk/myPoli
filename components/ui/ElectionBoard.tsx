import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";

const screenHeight = Dimensions.get("window").height;

export default function ElectionBoard({ site, onClose }) {
  return (
    <View style={styles.menu}>
      <Text style={styles.title}>{site.name}</Text>
      <Text style={styles.subtitle}>{site.address}</Text>
      <TouchableOpacity style={styles.option} onPress={() => alert("Directions")}>
        <Text style={styles.optionText}>Get Directions</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.option} onPress={() => alert("Hours")}>
        <Text style={styles.optionText}>View Voting Hours</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <Text style={styles.closeButtonText}>Close</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  menu: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: screenHeight / 2,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
  },
  option: {
    padding: 15,
    backgroundColor: "#007bff",
    borderRadius: 10,
    marginBottom: 10,
  },
  optionText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
  },
  closeButton: {
    padding: 15,
    backgroundColor: "#ccc",
    borderRadius: 10,
    marginTop: 10,
  },
  closeButtonText: {
    textAlign: "center",
    fontSize: 16,
    color: "#333",
  },
});
