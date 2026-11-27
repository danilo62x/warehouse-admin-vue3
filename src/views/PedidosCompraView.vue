<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Pedidos de Compra</h1>
      <p class="mt-1 text-sm text-muted">
        Acompanhe as ordens de reposição de estoque junto aos fornecedores.
      </p>
    </div>

    <CardComponent title="Pedidos de Compra" subtitle="Filtre por status ou pesquise por número/fornecedor" icon="shopping-bag">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Buscar pedido ou fornecedor..."
              class="h-9 w-52 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="statusFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todos</option>
            <option>Rascunho</option>
            <option>Enviado</option>
            <option>Em Trânsito</option>
            <option>Recebido</option>
            <option>Cancelado</option>
          </select>
          <button class="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <IconBase name="plus" :size="14" /> Novo Pedido
          </button>
        </div>
      </template>

      <div v-if="selected.length > 0" class="mb-3 flex items-center justify-between rounded-lg bg-brand-50 px-4 py-2 text-sm dark:bg-brand-500/10">
        <span class="font-medium text-brand-700 dark:text-brand-400">
          {{ selected.length }} pedido{{ selected.length > 1 ? 's' : '' }} selecionado{{ selected.length > 1 ? 's' : '' }}
        </span>
        <div class="flex gap-2">
          <button class="rounded-md border border-brand-300 px-2.5 py-1 text-xs font-medium text-brand-700 hover:bg-brand-100 dark:border-brand-500/40 dark:text-brand-400 dark:hover:bg-brand-500/20">Exportar</button>
          <button class="rounded-md border border-error-300 bg-white px-2.5 py-1 text-xs font-medium text-error-700 hover:bg-error-50 dark:border-error-500/40 dark:bg-transparent dark:text-error-400 dark:hover:bg-error-500/10">Cancelar</button>
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="w-12 py-3">
                <input type="checkbox" :checked="allSelected" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" @change="toggleAll" />
              </th>
              <th class="py-3 pr-4 font-medium">Nº Pedido</th>
              <th class="py-3 pr-4 font-medium">Fornecedor</th>
              <th class="py-3 pr-4 font-medium">Itens</th>
              <th class="py-3 pr-4 font-medium">Valor Total</th>
              <th class="py-3 pr-4 font-medium">Previsão Entrega</th>
              <th class="py-3 pr-4 font-medium">Status</th>
              <th class="py-3 pr-4 font-medium">Criado em</th>
              <th class="py-3 pr-4 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in filteredRows" :key="row.id" class="text-body">
              <td class="py-3">
                <input type="checkbox" v-model="selected" :value="row.id" class="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-500 dark:border-gray-700 dark:bg-gray-800" />
              </td>
              <td class="py-3 pr-4 font-mono text-xs text-muted">{{ row.numero }}</td>
              <td class="py-3 pr-4 font-medium text-heading">{{ row.fornecedor }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.itens }} itens</td>
              <td class="py-3 pr-4 font-medium text-heading">R$ {{ row.valor }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.previsao }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusClass(row.status)]">
                  {{ row.status }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.criado }}</td>
              <td class="py-3 pr-4">
                <div class="flex items-center justify-end gap-1">
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><IconBase name="eye" :size="16" /></button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><IconBase name="edit" :size="16" /></button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15"><IconBase name="trash" :size="16" /></button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="9" class="py-8 text-center text-sm text-muted">Nenhum pedido encontrado.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} pedidos</span>
          <div class="flex items-center gap-1">
            <button class="rounded-md border border-themed px-2.5 py-1 hover:bg-gray-50 dark:hover:bg-gray-800">Anterior</button>
            <button class="rounded-md bg-brand-500 px-2.5 py-1 text-white">1</button>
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
onMounted(() => ui.setPageTitle('Pedidos de Compra'))

const rows = [
  { id: '1', numero: 'PC-2026-037', fornecedor: 'TechDistrib Ltda', itens: 8, valor: '12.480,00', previsao: '05/07/2026', status: 'Em Trânsito', criado: '20/06/2026' },
  { id: '2', numero: 'PC-2026-036', fornecedor: 'EmbalaFácil S/A', itens: 3, valor: '3.210,00', previsao: '02/07/2026', status: 'Enviado', criado: '18/06/2026' },
  { id: '3', numero: 'PC-2026-035', fornecedor: 'ProFerr Ferramentas', itens: 12, valor: '7.650,00', previsao: '28/06/2026', status: 'Recebido', criado: '10/06/2026' },
  { id: '4', numero: 'PC-2026-034', fornecedor: 'HigieneTotal Com.', itens: 6, valor: '4.320,00', previsao: '30/06/2026', status: 'Em Trânsito', criado: '09/06/2026' },
  { id: '5', numero: 'PC-2026-033', fornecedor: 'TechDistrib Ltda', itens: 5, valor: '8.900,00', previsao: '—', status: 'Cancelado', criado: '05/06/2026' },
  { id: '6', numero: 'PC-2026-032', fornecedor: 'AliSupply Foods', itens: 4, valor: '2.760,00', previsao: '10/07/2026', status: 'Rascunho', criado: '27/06/2026' },
  { id: '7', numero: 'PC-2026-031', fornecedor: 'EmbalaFácil S/A', itens: 10, valor: '9.100,00', previsao: '01/07/2026', status: 'Recebido', criado: '02/06/2026' },
]

const search = ref('')
const statusFilter = ref('')
const selected = ref<string[]>([])

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.fornecedor.toLowerCase().includes(search.value.toLowerCase()) && !r.numero.toLowerCase().includes(search.value.toLowerCase())) return false
    if (statusFilter.value && r.status !== statusFilter.value) return false
    return true
  })
)

const allSelected = computed(
  () => filteredRows.value.length > 0 && filteredRows.value.every((r) => selected.value.includes(r.id))
)

function toggleAll() {
  if (allSelected.value) selected.value = []
  else selected.value = filteredRows.value.map((r) => r.id)
}

function statusClass(status: string) {
  if (status === 'Recebido') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (status === 'Em Trânsito') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  if (status === 'Enviado') return 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500'
  if (status === 'Rascunho') return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
