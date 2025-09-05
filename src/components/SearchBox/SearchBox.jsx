import PropTypes from 'prop-types';
import css from './SearchBox.module.css';

export default function SearchBox({ value, onChange }) {
  return (
    <div className={css.box}>
      <label htmlFor="search">Find contacts by name</label>
      <input
        id="search"
        className={css.input}
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Type a name…"
      />
    </div>
  );
}

SearchBox.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};
