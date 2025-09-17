import { api } from "~/convex/_generated/api"

export const useBudgetStore = defineStore('budgetStore', () => {
    const budgetInput = ref(
        {id: "",title: "", amount: 0, icon: '🤗'}
      )
      const user = ref()
        
         const {data, isPending} = useConvexQuery(api.budget.getBudgetList,{}) 

      const isUpdatate = ref(false)
      return {budgetInput, isUpdatate, data, isPending }
})