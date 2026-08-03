import { StyleSheet, Text, View } from 'react-native'
import ThemeView from '../components/ViewTheme';


export default function Contact() {
  return (
    <ThemeView safe={true} style={styles.contaier}>
      <Text style={styles.CardTitle}>Contact</Text>
    </ThemeView>
  );
}

const styles = StyleSheet.create({
  contaier: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    //  textAlign:'center',
    padding: 16,
    // marginBlock: 40,
  },
  text: {
    color: "blue",
    textAlign: "center",
  },
  CardTitle: {
    fontWeight: "bold",
    marginBlock: 10,
    color: "black",
    fontSize: 30,
  },
  cardBox: {
    marginTop: 20,
    backgroundColor: "#eee",
    borderRadius: 10,
    padding: 12,
    boxShadow: "5px 1px 10px rgba(0,0,0,0.1)",
  },
  img: {
    height: 200,
    width: 200,
    borderRadius: 20,
  },
});