import './styles.scss';

const FormInputFieldErrorMessage = ({ text }: { text: string }) => {
  return <span className="input-field__error-message">{text}</span>;
};

export default FormInputFieldErrorMessage;
