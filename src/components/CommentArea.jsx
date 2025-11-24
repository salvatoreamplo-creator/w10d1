import { Component } from 'react'
import CommentsList from './CommentsList'
import { Spinner } from 'react-bootstrap'
import AddComment from './AddComment'

const KEY =
  'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2NWJiYWIwMjViMjYxNTAwMTk4YTY5NmEiLCJpYXQiOjE3NjM2NTU0MTIsImV4cCI6MTc2NDg2NTAxMn0.87R7M9Hnw6l3Qbx0Zx0BpXPMIi1srqu-mPOLsgnn0m0'

const URL = 'https://striveschool-api.herokuapp.com/api/comments/'
// probabilmente dovevate usare qualcosa tipo https://striveschool-api.herokuapp.com/api/comments/039478273

class CommentArea extends Component {
  state = {
    recensioni: [],
    loading: true,
  }

  getComments = function () {
    fetch(URL + this.props.asin, {
      headers: {
        Authorization: KEY,
      },
    })
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error('errore nel recupero recensioni')
        }
      })
      .then((comments) => {
        console.log('COMMENTS', comments)
        this.setState({
          recensioni: comments,
          loading: false,
        })
      })
      .catch((err) => {
        console.log(err)
        this.setState({
          loading: false,
        })
      })
  }

  componentDidMount() {
    this.getComments()
  }

  render() {
    return (
      <>
        <h3>RECENSIONI</h3>
        {this.state.loading && (
          <div className="text-center">
            <Spinner animation="border" variant="info" />
          </div>
        )}
        <CommentsList recensioni={this.state.recensioni} />
        <AddComment asin={this.props.asin} />
      </>
    )
  }
}

export default CommentArea
