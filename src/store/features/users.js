import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

export const getRecipes = createAsyncThunk('users/getRecipes', 
  async (count, thunkAPI)=>{
    try {
      const response = await fetch('https://dummyjson.com/recipes?limit='+count)
      // console.log(response);
      if (!response.ok) {
        throw Error('Данные не найдены')
      }
      const result = await response.json()
      // console.log(count, thunkAPI);
      // console.log(result);
      return result.recipes
      
    } catch (error) {
      return thunkAPI.rejectWithValue(error)
    }
  })

const initialState = {
  count: 0,
  title: 'Пользователи', 
  skills: ['html', 'css', 'js'],
  recipes: null,
  isError: false
}

export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addCount: (state, action) => {
      console.log(action);
      state.count += action.payload
    },
    addSkill: (state, action)=>{
      state.skills.push(action.payload)
    }
  },
  extraReducers: (builder)=>{
    builder.addCase(getRecipes.pending, ()=>{ console.log('pending');})
    builder.addCase(getRecipes.fulfilled, (state, action)=>{ 
      state.recipes = action.payload
      // console.log(action);
    })
    builder.addCase(getRecipes.rejected, (state, action)=>{ 
      state.isError = action.payload.message
      // console.log(action.payload.message);
    })
  }
})

// Action creators are generated for each case reducer function
export const { addCount, addSkill } = usersSlice.actions

export default usersSlice.reducer