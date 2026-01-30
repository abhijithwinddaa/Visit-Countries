import {Component} from 'react'

import {
  AppComponent,
  Heading,
  CountriesList,
  ListItem,
  ListPara,
  ListButton,
  VisitedCountries,
  VisitedListDisplay,
  ListItem1,
  EmptyHeader,
  ItemBox,
  ThumbItem,
  NameBox,
  NameOfItem,
  DeleteButton,
} from './styledComponents'

class Home extends Component {
  constructor(props) {
    super(props)
    const {list} = props
    this.state = {list}
  }

  onClickChangeVisit = id => {
    this.setState(prevState => ({
      list: prevState.list.map(eachItem =>
        id === eachItem.id ? {...eachItem, isVisited: true} : eachItem,
      ),
    }))
  }

  removeVisit = id => {
    this.setState(prevState => ({
      list: prevState.list.map(eachItem =>
        id === eachItem.id ? {...eachItem, isVisited: false} : eachItem,
      ),
    }))
  }

  render() {
    const {list} = this.state
    const visitedCountries = list.filter(each => each.isVisited)

    return (
      <AppComponent>
        {/* Countries Section */}
        <Heading>Countries</Heading>

        <CountriesList>
          {list.map(eachItem => (
            <ListItem key={eachItem.id}>
              <ListPara>{eachItem.name}</ListPara>

              {eachItem.isVisited ? (
                <p
                  style={{
                    fontFamily: 'Roboto',
                    color: '#94a3b8',
                    marginRight: '5px',
                    marginBottom: '10px',
                  }}
                >
                  Visited
                </p>
              ) : (
                <ListButton
                  type="button"
                  onClick={() => this.onClickChangeVisit(eachItem.id)}
                >
                  Visit
                </ListButton>
              )}
            </ListItem>
          ))}
        </CountriesList>

        {/* Visited Countries Section */}
        <VisitedCountries>
          <h1
            style={{
              color: '#ffffff',
              fontFamily: 'Roboto',
              fontWeight: 'bold',
            }}
          >
            Visited Countries
          </h1>

          {visitedCountries.length === 0 ? (
            <EmptyHeader>No Countries Visited Yet</EmptyHeader>
          ) : (
            <VisitedListDisplay>
              {visitedCountries.map(eachItem => (
                <ListItem1 key={eachItem.id}>
                  <ItemBox>
                    <ThumbItem src={eachItem.imageUrl} alt="thumbnail" />
                    <NameBox>
                      <NameOfItem>{eachItem.name}</NameOfItem>
                      <DeleteButton
                        type="button"
                        onClick={() => this.removeVisit(eachItem.id)}
                      >
                        Remove
                      </DeleteButton>
                    </NameBox>
                  </ItemBox>
                </ListItem1>
              ))}
            </VisitedListDisplay>
          )}
        </VisitedCountries>
      </AppComponent>
    )
  }
}

export default Home
