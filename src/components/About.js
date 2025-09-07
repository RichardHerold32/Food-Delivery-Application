import { Component } from 'react';
import UserClass from './UserClass';
import UserContext from '../utils/UserContext';

class About extends Component {
  constructor(props) {
    super(props);
  }

  componentDidMount() {
    console.log('Parent Component Did Mount');
  }

  render() {
  

    return (
      <div className="about-page">
        <h1>About Class Component</h1>
        <div>
          LoggedInUser
          <UserContext.Consumer>
            {({ loggedInUser }) => <h1>{loggedInUser}</h1>}
          </UserContext.Consumer>
        </div>
        <h2>This is About Page</h2>
        <UserClass name={'Richard Herold'} location={'Hyderabad'} />
      </div>
    );
  }
}

export default About;
