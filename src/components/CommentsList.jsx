import { ListGroup } from 'react-bootstrap'
import SingleComment from './SingleComment'

const CommentsList = function (props) {
  return (
    <ListGroup>
      {props.recensioni.map((review) => {
        return <SingleComment review={review} key={review._id} />
      })}
    </ListGroup>
  )
}

export default CommentsList
