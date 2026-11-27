<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Movimentações</h1>
      <p class="mt-1 text-sm text-muted">
        Histórico de entradas, saídas e transferências de estoque.
      </p>
    </div>

    <CardComponent title="Movimentações" subtitle="Filtre por tipo ou pesquise por produto" icon="trending-up">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar produto ou SKU..."
              class="h-9 w-48 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="tipoFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos</option>
            <option>Entrada</option>
            <option>Saída</option>
            <option>Transferência</option>
            <option>Ajuste</option>
          </select>
          <button class="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <IconBase name="plus" :size="14" /> Registrar
          </button>
        </div>
      </template>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="py-3 pr-4 font-medium">Código</th>
              <th class="py-3 pr-4 font-medium">Produto</th>
              <th class="py-3 pr-4 font-medium">SKU</th>
              <th class="py-3 pr-4 font-medium">Tipo</th>
              <th class="py-3 pr-4 font-medium">Quantidade</th>
              <th class="py-3 pr-4 font-medium">Endereço</th>
              <th class="py-3 pr-4 font-medium">Operador</th>
              <th class="py-3 pr-4 font-medium">Data</th>
              <th class="py-3 pr-4 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in filteredRows" :key="row.id" class="text-body">
              <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.codigo }}</td>
              <td class="py-3 pr-4 font-medium text-heading">{{ row.produto }}</td>
              <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.sku }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', tipoClass(row.tipo)]">
                  {{ row.tipo }}
                </span>
              </td>
              <td class="py-3 pr-4 font-medium" :class="row.qtd.startsWith('+') ? 'text-success-600' : 'text-warning-600'">
                {{ row.qtd }}
              </td>
              <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.endereco }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.operador }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.data }}</td>
              <td class="py-3 pr-4">
                <div class="flex items-center justify-end gap-1">
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><IconBase name="eye" :size="16" /></button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="9" class="py-8 text-center text-sm text-muted">Nenhuma movimentação encontrada.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} movimentações</span>
          <div class="flex items-center gap-1">
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">2</button>
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Próximo</button>
          </div>
        </div>
      </template>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()
onMounted(() => ui.setPageTitle('Movimentações'))

const rows = [
  { id: '1', codigo: 'M00541', produto: 'Cabo USB-C 1m', sku: 'ELT-00142', tipo: 'Entrada', qtd: '+50', endereco: 'A-01-03', operador: 'Carlos R.', data: '28/06/2026 08:15' },
  { id: '2', codigo: 'M00540', produto: 'Luva de Proteção P', sku: 'FER-00028', tipo: 'Saída', qtd: '-12', endereco: 'C-04-01', operador: 'Ana S.', data: '28/06/2026 07:42' },
  { id: '3', codigo: 'M00539', produto: 'Fita Adesiva 50mm', sku: 'EMB-00093', tipo: 'Entrada', qtd: '+200', endereco: 'B-02-05', operador: 'Carlos R.', data: '27/06/2026 17:30' },
  { id: '4', codigo: 'M00538', produto: 'Teclado Mecânico ABNT2', sku: 'ELT-00217', tipo: 'Saída', qtd: '-5', endereco: 'A-03-02', operador: 'Pedro L.', data: '27/06/2026 14:10' },
  { id: '5', codigo: 'M00537', produto: 'Caixa de Papelão G', sku: 'EMB-00110', tipo: 'Saída', qtd: '-80', endereco: 'D-01-01', operador: 'Ana S.', data: '25/06/2026 11:50' },
  { id: '6', codigo: 'M00536', produto: 'Álcool Gel 500ml', sku: 'HIG-00034', tipo: 'Transferência', qtd: '+30', endereco: 'B-05-02', operador: 'Pedro L.', data: '25/06/2026 09:20' },
  { id: '7', codigo: 'M00535', produto: 'Mouse sem fio 2.4GHz', sku: 'ELT-00305', tipo: 'Ajuste', qtd: '-3', endereco: 'A-02-04', operador: 'Carlos R.', data: '24/06/2026 16:05' },
  { id: '8', codigo: 'M00534', produto: 'Café Torrado 500g', sku: 'ALI-00007', tipo: 'Entrada', qtd: '+60', endereco: 'E-01-01', operador: 'Ana S.', data: '24/06/2026 08:00' },
]

const search = ref('')
const tipoFilter = ref('')

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.produto.toLowerCase().includes(search.value.toLowerCase()) && !r.sku.toLowerCase().includes(search.value.toLowerCase())) return false
    if (tipoFilter.value && r.tipo !== tipoFilter.value) return false
    return true
  })
)

function tipoClass(tipo: string) {
  if (tipo === 'Entrada') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (tipo === 'Saída') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  if (tipo === 'Transferência') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
}
</script>
