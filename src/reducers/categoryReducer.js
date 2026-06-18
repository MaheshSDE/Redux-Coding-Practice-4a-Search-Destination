const initialCategoryState = {
  categories: [
    'All',
    'Uttar Pradesh',
    'New Delhi',
    'Maharashtra',
    'Rajasthan',
    'Karnataka',
    'Telangana',
    'West Bengal',
    'Tamil Nadu',
  ],
  selectedCategory: 'All',
}

const categoryReducer = (state = initialCategoryState, action) => {
  switch (action.type) {
    case 'SET_SELECTED_CATEGORY':
      return {
        ...state,
        selectedCategory: action.payload,
      }
    default:
      return state
  }
}

export default categoryReducer
