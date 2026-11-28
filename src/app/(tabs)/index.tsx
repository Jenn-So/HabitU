import { useCallback, useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, Alert, StyleSheet } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import {
  carregarHabitos,
  salvarHabitos,
  carregarConclusoes,
  salvarConclusoes,
} from '../../armazenamento';
import { dataDeHoje, horarioJaPassou } from '../../datas';
import type { Habito, Conclusoes } from '../../tipos';

export default function HojeScreen() {
  const router = useRouter();

  const [habitos, setHabitos] = useState<Habito[]>([]);
  const [conclusoes, setConclusoes] = useState<Conclusoes>({});

  // Relógio: a cada 60 segundos muda este número, o que faz a tela se
  // redesenhar e reavaliar quem já está atrasado.
  const [, setTique] = useState(0);
  useEffect(() => {
    const relogio = setInterval(() => setTique((n) => n + 1), 60000);
    return () => clearInterval(relogio); // limpeza ao sair da tela
  }, []);

  const hoje = dataDeHoje();
  const feitosHoje = conclusoes[hoje] ?? [];

  useFocusEffect(
    useCallback(() => {
      async function carregar() {
        setHabitos(await carregarHabitos());
        setConclusoes(await carregarConclusoes());
      }
      carregar();
    }, [])
  );

  async function alternar(idHabito: string) {
    const jaFeito = feitosHoje.includes(idHabito);
    const novosFeitos = jaFeito
      ? feitosHoje.filter((id) => id !== idHabito)
      : [...feitosHoje, idHabito];

    const novasConclusoes = { ...conclusoes, [hoje]: novosFeitos };
    setConclusoes(novasConclusoes);
    await salvarConclusoes(novasConclusoes);
  }

  async function excluir(idHabito: string) {
    const novaLista = habitos.filter((h) => h.id !== idHabito);

    const novasConclusoes: Conclusoes = {};
    for (const dia in conclusoes) {
      novasConclusoes[dia] = conclusoes[dia].filter((id) => id !== idHabito);
    }

    setHabitos(novaLista);
    setConclusoes(novasConclusoes);
    await salvarHabitos(novaLista);
    await salvarConclusoes(novasConclusoes);
  }

  function confirmarExclusao(habito: Habito) {
    Alert.alert('Excluir hábito', `Deseja excluir "${habito.nome}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => excluir(habito.id) },
    ]);
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={habitos}
        extraData={[conclusoes, hoje]}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Nenhum hábito ainda. Toque em "+ Novo hábito" para começar.
          </Text>
        }
        renderItem={({ item }) => {
          const feito = feitosHoje.includes(item.id);
          // Atrasado = tem horário, já passou dele e ainda não foi feito hoje.
          const atrasado =
            !feito && !!item.horario && horarioJaPassou(item.horario);

          return (
            <View
              style={[
                styles.card,
                feito && styles.cardFeito,
                atrasado && styles.cardAtrasado,
              ]}
            >
              <Pressable onPress={() => alternar(item.id)} hitSlop={10}>
                <Text style={styles.check}>{feito ? '✅' : '⬜'}</Text>
              </Pressable>

              <View style={styles.textos}>
                <Text style={[styles.nome, feito && styles.nomeFeito]}>
                  {item.nome}
                </Text>
                {!!item.horario && (
                  <Text style={[styles.horario, atrasado && styles.horarioAtrasado]}>
                    {atrasado ? 'Atrasado · até ' : 'Até '}
                    {item.horario}
                  </Text>
                )}
              </View>

              <Pressable onPress={() => confirmarExclusao(item)} hitSlop={10}>
                <Text style={styles.lixeira}>🗑️</Text>
              </Pressable>
            </View>
          );
        }}
      />
      <Pressable style={styles.botao} onPress={() => router.push('/novo-habito')}>
        <Text style={styles.botaoTexto}>+ Novo hábito</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  vazio: { fontSize: 16, color: '#666', textAlign: 'center', marginTop: 32 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: '#F2F2F2', // normal: cinza claro
    borderWidth: 2,
    borderColor: 'transparent', // borda invisível, para o card não "pular"
  },
  cardFeito: { backgroundColor: '#E6F7EC', borderColor: '#2ECC71' },
  cardAtrasado: { backgroundColor: '#FFE3E3', borderColor: '#E74C3C' },
  check: { fontSize: 22, marginRight: 12 },
  textos: { flex: 1 },
  nome: { fontSize: 16 },
  nomeFeito: { textDecorationLine: 'line-through', color: '#888' },
  horario: { fontSize: 13, color: '#666', marginTop: 2 },
  horarioAtrasado: { color: '#C0392B', fontWeight: 'bold' },
  lixeira: { fontSize: 20 },
  botao: {
    backgroundColor: '#E84393',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  botaoTexto: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});