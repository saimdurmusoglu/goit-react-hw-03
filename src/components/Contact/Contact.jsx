// src/components/Contact/Contact.jsx
import PropTypes from 'prop-types';
import css from './Contact.module.css';

function UserIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      {/* baş */}
      <circle cx="12" cy="8" r="4" />
      {/* omuzlar */}
      <path d="M4 20c0-4 4.5-6.5 8-6.5s8 2.5 8 6.5v1H4v-1z" />
    </svg>
  );
}

function PhoneIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M3 6a2 2 0 0 1 2-2h2c.8 0 1.5.5 1.7 1.2l.7 2.6c.2.7 0 1.5-.5 2L7.7 11a13 13 0 0 0 5.6 5.6l1.2-1.2c.5-.5 1.3-.7 2-.5l2.6.7c.7.2 1.2.9 1.2 1.7v2a2 2 0 0 1-2 2h-1C10.2 21 3 13.8 3 5.9V6z" />
    </svg>
  );
}

export default function Contact({ contact, onDelete }) {
  return (
    <div className={css.card}>
      <div className={css.left}>
        <div className={css.row}>
          <UserIcon className={css.icon} />
          <div className={css.name}>{contact.name}</div>
        </div>
        <div className={css.row}>
          <PhoneIcon className={css.icon} />
          <div className={css.phone}>{contact.number}</div>
        </div>
      </div>

      <button
        className={css.btn}
        onClick={() => onDelete(contact.id)}
        type="button"
      >
        Delete
      </button>
    </div>
  );
}

Contact.propTypes = {
  contact: PropTypes.exact({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    number: PropTypes.string.isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
};
