import {Component} from 'react'
import './index.css'


class DestinationSearch extends Component {
state = {searchInput: ''}


onChangeSearchInput = event => {
this.setState({searchInput: event.target.value})
}


render() {
const {searchInput} = this.state
const {destinationsList} = this.props


const searchResults = destinationsList.filter(each =>
each.name.toLowerCase().includes(searchInput.toLowerCase()),
)


return (
<div className="app-container">
<h1 className="heading">Destination Search</h1>
<div className="search-container">
<input
type="search"
onChange={this.onChangeSearchInput}
value={searchInput}
className="search-input"
placeholder="Search"
/>
</div>


<ul className="destinations-list">
{searchResults.map(each => (
<li className="destination-item" key={each.id}>
<img src={each.imgUrl} alt={each.name} className="destination-img" />
<p className="name">{each.name}</p>
</li>
))}
</ul>
</div>
)
}
}


export default DestinationSearch