<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-title-sm font-bold text-heading">Endereços</h1>
      <p class="mt-1 text-sm text-muted">
        Mapa de posições (rua–coluna–nível) do armazém.
      </p>
    </div>

    <CardComponent title="Endereços de Armazenagem" subtitle="Filtre por rua ou situação" icon="grid">
      <template #toolbar>
        <div class="flex items-center gap-2">
          <div class="relative">
            <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <IconBase name="search" :size="16" />
            </span>
            <input
              v-model="search"
              type="text"
              placeholder="Ex.: A-01-03"
              class="h-9 w-40 rounded-lg border border-themed bg-gray-50 pl-9 pr-3 text-sm text-body outline-none focus:border-brand-300 focus-ring dark:bg-gray-900"
            />
          </div>
          <select
            v-model="situacaoFilter"
            class="h-9 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card"
          >
            <option value="">Todas</option>
            <option>Ocupado</option>
            <option>Livre</option>
            <option>Bloqueado</option>
          </select>
          <button class="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-500 px-3 text-sm font-medium text-white hover:bg-brand-600">
            <IconBase name="plus" :size="14" /> Novo
          </button>
        </div>
      </template>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="py-3 pr-4 font-medium">Endereço</th>
              <th class="py-3 pr-4 font-medium">Rua</th>
              <th class="py-3 pr-4 font-medium">Coluna</th>
              <th class="py-3 pr-4 font-medium">Nível</th>
              <th class="py-3 pr-4 font-medium">Tipo</th>
              <th class="py-3 pr-4 font-medium">Capacidade</th>
              <th class="py-3 pr-4 font-medium">Produto Alocado</th>
              <th class="py-3 pr-4 font-medium">Situação</th>
              <th class="py-3 pr-4 font-medium text-right">Ações</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in filteredRows" :key="row.id" class="text-body">
              <td class="py-3 pr-4 font-mono font-semibold text-heading">{{ row.endereco }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.rua }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.coluna }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.nivel }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.tipo }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.capacidade }}</td>
              <td class="py-3 pr-4 text-muted">{{ row.produto || '—' }}</td>
              <td class="py-3 pr-4">
                <span :class="['inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', situacaoClass(row.situacao)]">
                  {{ row.situacao }}
                </span>
              </td>
              <td class="py-3 pr-4">
                <div class="flex items-center justify-end gap-1">
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><IconBase name="eye" :size="16" /></button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-gray-100 hover:text-brand-500 dark:hover:bg-gray-800"><IconBase name="edit" :size="16" /></button>
                  <button class="rounded-md p-1.5 text-muted hover:bg-error-50 hover:text-error-600 dark:hover:bg-error-500/15"><IconBase name="trash" :size="16" /></button>
                </div>
              </td>
            </tr>
            <tr v-if="filteredRows.length === 0">
              <td colspan="9" class="py-8 text-center text-sm text-muted">Nenhum endereço encontrado.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <template #footer>
        <div class="flex items-center justify-between text-xs text-muted">
          <span>Mostrando {{ filteredRows.length }} de {{ rows.length }} endereços</span>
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
onMounted(() => ui.setPageTitle('Endereços'))

const rows = [
  { id: '1', endereco: 'A-01-01', rua: 'A', coluna: '01', nivel: '01', tipo: 'Porta-palete', capacidade: '1.000 kg', produto: 'Cabo USB-C 1m', situacao: 'Ocupado' },
  { id: '2', endereco: 'A-01-02', rua: 'A', coluna: '01', nivel: '02', tipo: 'Porta-palete', capacidade: '1.000 kg', produto: null, situacao: 'Livre' },
  { id: '3', endereco: 'A-01-03', rua: 'A', coluna: '01', nivel: '03', tipo: 'Porta-palete', capacidade: '800 kg', produto: 'Teclado Mecânico', situacao: 'Ocupado' },
  { id: '4', endereco: 'B-02-01', rua: 'B', coluna: '02', nivel: '01', tipo: 'Flow Rack', capacidade: '200 kg', produto: 'Fita Adesiva 50mm', situacao: 'Ocupado' },
  { id: '5', endereco: 'B-02-02', rua: 'B', coluna: '02', nivel: '02', tipo: 'Flow Rack', capacidade: '200 kg', produto: null, situacao: 'Livre' },
  { id: '6', endereco: 'C-04-01', rua: 'C', coluna: '04', nivel: '01', tipo: 'Cantilever', capacidade: '500 kg', produto: 'Luva de Proteção P', situacao: 'Ocupado' },
  { id: '7', endereco: 'D-01-01', rua: 'D', coluna: '01', nivel: '01', tipo: 'Porta-palete', capacidade: '1.200 kg', produto: 'Caixa de Papelão G', situacao: 'Ocupado' },
  { id: '8', endereco: 'E-01-01', rua: 'E', coluna: '01', nivel: '01', tipo: 'Câmara fria', capacidade: '600 kg', produto: 'Café Torrado 500g', situacao: 'Ocupado' },
  { id: '9', endereco: 'E-01-02', rua: 'E', coluna: '01', nivel: '02', tipo: 'Câmara fria', capacidade: '600 kg', produto: null, situacao: 'Bloqueado' },
]

const search = ref('')
const situacaoFilter = ref('')

const filteredRows = computed(() =>
  rows.filter((r) => {
    if (search.value && !r.endereco.toLowerCase().includes(search.value.toLowerCase())) return false
    if (situacaoFilter.value && r.situacao !== situacaoFilter.value) return false
    return true
  })
)

function situacaoClass(situacao: string) {
  if (situacao === 'Livre') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (situacao === 'Ocupado') return 'bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
  return 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500'
}
</script>
