import './styles.scss';

const VacancyCreateForm = () => {
  return (
    <form action="" className="vacancy-create-form">
      <div className="vacancy-create-form__job-title">
        <label htmlFor="vacancy-create-form__job-title">Должность:</label>
        <input id="vacancy-create-form__job-title" type="text" aria-label="Ввод должности" />
      </div>
      <div className="vacancy-create-form__salary">
        <label htmlFor="vacancy-create-form__salary">Оклад:</label>
        <input id="vacancy-create-form__salary" type="text" aria-label="Ввод оклада" />
      </div>
      <div className="vacancy-create-form__salary">
        <label htmlFor='vacancy-create-form__select-companies'>Ваша компания:</label>
        <select id="vacancy-create-form__select-companies">
          <option value="msk">google</option>
          <option value="spb">apple</option>
        </select>
      </div>
      <div className="vacancy-create-form__location">
        <label htmlFor="vacancy-create-form__location">Местонахождение:</label>
        <input id="vacancy-create-form__location" type="text" aria-label="Ввод местонахождения" />
      </div>
      <div className="vacancy-create-form__description">
        <label htmlFor="vacancy-create-form__description">Описание:</label>
        <textarea id="vacancy-create-form__description" aria-label="Ввод описания" />
      </div>
      <div>
        <button className="primary-button vacancy-create-form__button">
          создать вакансию
        </button>
      </div>
    </form>
  );
};

export default VacancyCreateForm;
