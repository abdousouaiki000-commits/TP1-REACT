// ListCourses.js
import PropTypes from 'prop-types';

function ListCourses({ elements }) {
    return (
        <ul>
            {elements.map((element, index) => (
                <li key={index}>{element}</li>
            ))}
        </ul>
    );
}

ListCourses.propTypes = {
    elements: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default ListCourses;