export const useExpenseStore = defineStore('expenseStore', () => {
    const expenseInput = ref(
        {id: "",title: "", amount: 0}
      )
      return {expenseInput}
})