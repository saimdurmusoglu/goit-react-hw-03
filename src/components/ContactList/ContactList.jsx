import PropTypes from 'prop-types';
import Contact from '../Contact/Contact.jsx';
import css from './ContactList.module.css';

export default function ContactList({ items, onDelete }) {
  return (
    <div className={css.list}>
      {items.map(c => (
        <Contact key={c.id} contact={c} onDelete={onDelete} />
      ))}
    </div>
  );
}

ContactList.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.exact({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      number: PropTypes.string.isRequired,
    })
  ).isRequired,
  onDelete: PropTypes.func.isRequired,
};
