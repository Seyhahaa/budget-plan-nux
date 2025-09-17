
<template>
    <div class="card">
        <h2 v-if="isPending">Loading...</h2>
        <Chart v-else type="bar" :data="chartData" :options="chartOptions" class="h-[30rem]" />
    </div>
</template>

<script setup>
import Chart from 'primevue/chart';
import { ref, onMounted } from "vue";
import { api } from '~/convex/_generated/api';
const { user } = useUser()
const budgetStore = useBudgetStore();
const { data, isPending } = storeToRefs(budgetStore);
const labels = ref([]);
const totalExpense = ref(0);
const totalBudget = ref(0);

    labels.value = data.value?.map(i => i.budgetName)
    totalExpense.value = data.value?.map(i => i.expense)
    totalBudget.value = data.value?.map(i => i.total)

onMounted(() => {
    chartData.value = setChartData();
    chartOptions.value = setChartOptions();
    
});

const chartData = ref();
const chartOptions = ref();
const setChartData = () =>  {
    const documentStyle = getComputedStyle(document.documentElement);
    return {
        labels: labels?.value,
        datasets: [
            {
                type: 'bar',
                label: 'ថវិការសរុប',
                backgroundColor: documentStyle.getPropertyValue('--p-cyan-500'),
                data: totalBudget?.value
            },
            {
                type: 'bar',
                label: 'ចំណាយសរុប',
                backgroundColor: documentStyle.getPropertyValue('--p-gray-500'),
                data: totalExpense?.value
            },

        ]
    };
};
const setChartOptions = () =>  {
    const documentStyle = getComputedStyle(document.documentElement);
    const textColor = documentStyle.getPropertyValue('--p-text-color');
    const textColorSecondary = documentStyle.getPropertyValue('--p-text-muted-color');
    const surfaceBorder = documentStyle.getPropertyValue('--p-content-border-color');

    return {
        maintainAspectRatio: false,
        aspectRatio: 0.8,
        plugins: {
            tooltips: {
                mode: 'index',
                intersect: false
            },
            legend: {
                labels: {
                    color: textColor
                }
            }
        },
        scales: {
            x: {
                stacked: true,
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            },
            y: {
                stacked: true,
                ticks: {
                    color: textColorSecondary
                },
                grid: {
                    color: surfaceBorder
                }
            }
        }
    };
}
</script>
