import { Component } from 'react'
import { Button, Form } from 'react-bootstrap'

const KEY =
  'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2NWJiYWIwMjViMjYxNTAwMTk4YTY5NmEiLCJpYXQiOjE3NjM2NTU0MTIsImV4cCI6MTc2NDg2NTAxMn0.87R7M9Hnw6l3Qbx0Zx0BpXPMIi1srqu-mPOLsgnn0m0'

const URL = 'https://striveschool-api.herokuapp.com/api/comments/'

class AddComment extends Component {
  state = {
    review: {
      comment: '',
      rate: '5',
      elementId: this.props.asin,
    },
  }

  render() {
    return (
      <Form
        onSubmit={(e) => {
          e.preventDefault()
          fetch(URL, {
            method: 'POST',
            body: JSON.stringify(this.state.review),
            headers: {
              Authorization: KEY,
              'Content-Type': 'application/json',
            },
          })
            .then((response) => {
              if (response.ok) {
                alert('COMMENTO SALVATO')
              } else {
                throw new Error('errore nel salvataggio recensione')
              }
            })
            .catch((err) => {
              console.log('err', err)
            })
        }}
      >
        <Form.Group className="mb-3">
          <Form.Label>Commento</Form.Label>
          <Form.Control
            required
            type="text"
            value={this.state.review.comment}
            onChange={(e) => {
              this.setState({
                review: {
                  ...this.state.review,
                  comment: e.target.value,
                },
              })
            }}
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Valutazione</Form.Label>
          <Form.Select
            value={this.state.review.rate}
            onChange={(e) => {
              this.setState({
                review: {
                  ...this.state.review,
                  rate: e.target.value,
                },
              })
            }}
          >
            <option>5</option>
            <option>4</option>
            <option>3</option>
            <option>2</option>
            <option>1</option>
          </Form.Select>
        </Form.Group>
        <Button type="submit">SALVA</Button>
      </Form>
    )
  }
}

export default AddComment
