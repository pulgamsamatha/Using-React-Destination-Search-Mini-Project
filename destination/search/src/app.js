import DestinationSearch from './components/DestinationSearch'


const destinationsList = [
{
id: 1,
name: 'Araku Valley',
imgUrl: 'https://assets.ccbp.in/frontend/react-js/visit-countries/araku-valley-img.png',
},
{
id: 2,
name: 'Goa Beach',
imgUrl: 'https://assets.ccbp.in/frontend/react-js/visit-countries/goa-img.png',
},
{
id: 3,
name: 'Taj Mahal',
imgUrl: 'https://assets.ccbp.in/frontend/react-js/visit-countries/taj-mahal-img.png',
},
// Add more if you want
]


const App = () => <DestinationSearch destinationsList={destinationsList} />


export default App