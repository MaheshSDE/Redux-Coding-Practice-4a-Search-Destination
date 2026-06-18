import {useSelector, useDispatch} from 'react-redux'
import {
  setSearchInput,
  setSelectedCategory,
} from '../../actions/destinationActions'
import DestinationItem from '../DestinationItem'
import './index.css'

const DestinationSearch = () => {
  const searchInput = useSelector(state => state.destinationState.searchInput)
  const destinationsList = useSelector(
    state => state.destinationState.destinationsList,
  )
  const categories = useSelector(state => state.categoryState.categories)
  const selectedCategory = useSelector(
    state => state.categoryState.selectedCategory,
  )
  const dispatch = useDispatch()

  const onChangeSearchInput = event => {
    dispatch(setSearchInput(event.target.value))
  }

  const onChangeCategory = event => {
    dispatch(setSelectedCategory(event.target.value))
  }

  const filteredDestinations = destinationsList.filter(
    eachDestination =>
      eachDestination.name.toLowerCase().includes(searchInput.toLowerCase()) &&
      (selectedCategory === 'All' ||
        eachDestination.location.includes(selectedCategory)),
  )

  return (
    <div className="app-container">
      <div className="destinations-search-container">
        <h1 className="heading">Explore Indian Destinations</h1>
        <div className="search-input-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/destinations-search-icon-img.png"
            alt="search icon"
            className="search-icon"
          />
          <input
            type="search"
            className="search-input"
            placeholder="Search for a destination"
            value={searchInput}
            onChange={onChangeSearchInput}
          />
          <select
            className="category-select"
            value={selectedCategory}
            onChange={onChangeCategory}
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        <ul className="destinations-list">
          {filteredDestinations.length > 0 ? (
            filteredDestinations.map(eachDestination => (
              <DestinationItem
                key={eachDestination.id}
                destinationDetails={eachDestination}
              />
            ))
          ) : (
            <h1 className="no-results">No destinations found</h1>
          )}
        </ul>
      </div>
    </div>
  )
}

export default DestinationSearch
