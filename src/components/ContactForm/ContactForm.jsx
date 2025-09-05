import PropTypes from 'prop-types';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { nanoid } from 'nanoid';
import css from './ContactForm.module.css';

const schema = Yup.object({
  name: Yup.string().trim().min(3).max(50).required('Required'),
  number: Yup.string().trim().min(3).max(50).required('Required'),
});

export default function ContactForm({ onAdd }) {
  return (
    <div className={css.card}>
      <Formik
        initialValues={{ name: '', number: '' }}
        validationSchema={schema}
        onSubmit={(values, { resetForm }) => {
          onAdd({
            id: nanoid(),
            name: values.name.trim(),
            number: values.number.trim(),
          });
          resetForm();
        }}
      >
        {({ isSubmitting }) => (
          <Form noValidate>
            <div className={css.field}>
              <label htmlFor="name">Name</label>
              <Field
                id="name"
                name="name"
                className={css.input}
                placeholder="Name"
              />
              <ErrorMessage name="name" component="div" className={css.error} />
            </div>

            <div className={css.field}>
              <label htmlFor="number">Number</label>
              <Field
                id="number"
                name="number"
                className={css.input}
                placeholder="Phone number"
              />
              <ErrorMessage
                name="number"
                component="div"
                className={css.error}
              />
            </div>

            <button
              className={css.button}
              type="submit"
              disabled={isSubmitting}
            >
              Add contact
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}

ContactForm.propTypes = {
  onAdd: PropTypes.func.isRequired,
};
