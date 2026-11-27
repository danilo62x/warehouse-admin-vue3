<template>
  <div class="space-y-6">
    <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 class="text-title-sm font-bold text-heading">Dashboard</h1>
        <p class="mt-1 text-sm text-muted">
          Visão geral do armazém nos últimos 30 dias.
        </p>
      </div>
      <div class="flex items-center gap-2">
        <select class="h-10 rounded-lg border border-themed bg-card-bg px-3 text-sm text-body outline-none focus:border-brand-300 focus-ring surface-card">
          <option>Últimos 30 dias</option>
          <option>Últimos 7 dias</option>
          <option>Este mês</option>
          <option>Este ano</option>
        </select>
        <button class="inline-flex h-10 items-center gap-2 rounded-lg bg-brand-500 px-4 text-sm font-medium text-white shadow-theme-xs hover:bg-brand-600">
          <IconBase name="plus" :size="16" /> Nova movimentação
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatsCard title="SKUs em Estoque" value="4.872" icon="package" accent="brand" trend="up" trend-value="6,3%" />
      <StatsCard title="Movimentações" value="1.241" icon="trending-up" accent="success" trend="up" trend-value="14,2%" />
      <StatsCard title="Pedidos de Compra" value="37" icon="shopping-bag" accent="warning" trend="down" trend-value="3,1%" />
      <StatsCard title="Endereços Ocupados" value="68%" icon="grid" accent="info" trend="up" trend-value="2,5%" />
    </div>

    <div class="grid grid-cols-1 gap-6 xl:grid-cols-3">
      <CardComponent title="Movimentações por mês" subtitle="Entradas e saídas do trimestre" icon="chart" class="xl:col-span-2">
        <div class="space-y-4">
          <div v-for="row in movimentacaoChart" :key="row.label" class="flex items-center gap-4">
            <span class="w-12 text-xs font-medium text-muted">{{ row.label }}</span>
            <div class="flex h-3 flex-1 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                class="bg-brand-500 transition-all"
                :style="{ width: row.value + '%' }"
              />
            </div>
            <span class="w-24 text-right text-sm font-medium text-heading">
              {{ row.amount }} mov.
            </span>
          </div>
        </div>
      </CardComponent>

      <CardComponent title="Categorias mais movimentadas" subtitle="Top 5 categorias" icon="grid">
        <ul class="space-y-4">
          <li v-for="cat in topCategorias" :key="cat.label" class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <span
                class="flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold"
                :class="cat.bg"
              >
                {{ cat.label.charAt(0) }}
              </span>
              <div>
                <p class="text-sm font-medium text-heading">{{ cat.label }}</p>
                <p class="text-xs text-muted">{{ cat.quantidade }} SKUs</p>
              </div>
            </div>
            <span
              class="text-xs font-semibold"
              :class="cat.delta.startsWith('-') ? 'text-error-500' : 'text-success-600'"
            >
              {{ cat.delta }}
            </span>
          </li>
        </ul>
      </CardComponent>
    </div>

    <CardComponent title="Movimentações recentes" subtitle="Últimas entradas e saídas registradas" icon="trending-up">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm">
          <thead class="border-b border-themed text-xs uppercase tracking-wide text-muted">
            <tr>
              <th class="py-3 pr-4 font-medium">Código</th>
              <th class="py-3 pr-4 font-medium">Produto</th>
              <th class="py-3 pr-4 font-medium">Endereço</th>
              <th class="py-3 pr-4 font-medium">Qtd.</th>
              <th class="py-3 pr-4 font-medium">Tipo</th>
              <th class="py-3 pr-4 font-medium">Data</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-themed">
            <tr v-for="row in movRecentes" :key="row.id" class="text-body">
              <td class="py-3 pr-4 font-mono text-xs text-muted">#{{ row.id }}</td>
              <td class="py-3 pr-4 font-medium text-heading">{{ row.produto }}</td>
              <td class="py-3 pr-4 text-muted font-mono text-xs">{{ row.endereco }}</td>
              <td class="py-3 pr-4">{{ row.qtd }}</td>
              <td class="py-3 pr-4">
                <span
                  :class="[
                    'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
                    tipoClass(row.tipo),
                  ]"
                >
                  {{ row.tipo }}
                </span>
              </td>
              <td class="py-3 pr-4 text-muted">{{ row.data }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </CardComponent>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useUiStore } from '@/stores/ui'
import StatsCard from '@/components/ui/StatsCard.vue'
import CardComponent from '@/components/ui/CardComponent.vue'
import IconBase from '@/components/ui/IconBase.vue'

const ui = useUiStore()

onMounted(() => ui.setPageTitle('Dashboard'))

const movimentacaoChart = [
  { label: 'Jan', value: 55, amount: '892' },
  { label: 'Fev', value: 70, amount: '1.134' },
  { label: 'Mar', value: 48, amount: '773' },
  { label: 'Abr', value: 82, amount: '1.328' },
  { label: 'Mai', value: 95, amount: '1.541' },
  { label: 'Jun', value: 76, amount: '1.241' },
]

const topCategorias = [
  { label: 'Eletrônicos', quantidade: '312', delta: '+12,4%', bg: 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400' },
  { label: 'Ferramentas', quantidade: '204', delta: '+5,7%', bg: 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500' },
  { label: 'Embalagens', quantidade: '198', delta: '+8,1%', bg: 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500' },
  { label: 'Higiene', quantidade: '155', delta: '-2,3%', bg: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-500' },
  { label: 'Alimentos', quantidade: '103', delta: '+1,8%', bg: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-500' },
]

const movRecentes = [
  { id: 'M00541', produto: 'Cabo USB-C 1m', endereco: 'A-01-03', qtd: '+50 un', tipo: 'Entrada', data: 'Hoje, 08:15' },
  { id: 'M00540', produto: 'Luva de Proteção P', endereco: 'C-04-01', qtd: '-12 un', tipo: 'Saída', data: 'Hoje, 07:42' },
  { id: 'M00539', produto: 'Fita Adesiva 50mm', endereco: 'B-02-05', qtd: '+200 un', tipo: 'Entrada', data: 'Ontem, 17:30' },
  { id: 'M00538', produto: 'Teclado Mecânico ABNT2', endereco: 'A-03-02', qtd: '-5 un', tipo: 'Saída', data: 'Ontem, 14:10' },
  { id: 'M00537', produto: 'Caixa de Papelão G', endereco: 'D-01-01', qtd: '-80 un', tipo: 'Saída', data: '25/06/2026' },
]

function tipoClass(tipo: string) {
  if (tipo === 'Entrada') return 'bg-success-50 text-success-700 dark:bg-success-500/15 dark:text-success-500'
  if (tipo === 'Saída') return 'bg-warning-50 text-warning-700 dark:bg-warning-500/15 dark:text-warning-500'
  return 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
}
</script>
