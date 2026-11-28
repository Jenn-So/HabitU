import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { carregarHabitos, salvarHabitos } from '../armazenamento';
import type { Habito } from '../tipos';

// Deixa só números (máximo 4) e coloca os dois pontos: "1830" vira "18:30".
function formatarHorario(texto: string): string {
  const numeros = texto.replace(/\D/g, '').slice(0, 4);
  if (numeros.length <= 2) return numeros;
  return `${numeros.slice(0, 2)}:${numeros.slice(2)}`;
}

// Confere se o texto é um horário válido, de 00:00 a 23:59.
function horarioValido(texto: string): boolean {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(texto);
}

export default function NovoHabitoScreen() {
  const router = useRouter();

  const [nome, setNome] = useState('');
  const [horario, setHorario] = useState('');
  const [erro, setErro] = useState('');

  async function salvar() {
    const nomeLimpo = nome.trim();
    if (nomeLimpo === '') return;

    // O horário é opcional, mas se foi preenchido precisa estar certo.
    if (horario !== '' && !horarioValido(horario)) {
      setErro('Use o formato HH:MM, como 08:30 ou 18:00.');
      return;
    }
    setErro('');

    const novoHabito: Habito = {
      id: Date.now().toString(),
      nome: nomeLimpo,
      criadoEm: new Date().toISOString(),
      // Se o campo ficou vazio, o hábito fica sem horário.
      horario: horario === '' ? undefined : horario,
    };

    const habitos = await carregarHabitos();
    await salvarHabitos([...habitos, novoHabito]);

    router.back();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome do hábito</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: Ler 20 minutos"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>Horário limite (opcional)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: 12:00"
        value={horario}
        onChangeText={(texto) => setHorario(formatarHorario(texto))}
        keyboardType="number-pad"
        maxLength={5}
      />

      {erro !== '' && <Text style={styles.erro}>{erro}</Text>}

      <Pressable style={styles.botao} onPress={salvar}>
        <Text style={styles.botaoTexto}>Salvar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  label: { fontSize: 16, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 12,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  erro: { color: '#E74C3C', fontSize: 14, marginBottom: 12 },
  botao: {
    backgroundColor: '#E84393',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  botaoTexto: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});