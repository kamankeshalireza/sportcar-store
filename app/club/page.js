import Form from '../../components/Form';

export default function Club() {
  return (
    <section className="wrap inner-page">
      <div className="page-intro">
        <span className="eyebrow">206VEX COMMUNITY</span>
        <h1>باشگاه مشتریان</h1>
        <p>عضو شو، تجربه‌ات را ثبت کن و به بهتر شدن فروشگاه کمک کن.</p>
      </div>

      <div className="forms">
        <div className="form-panel">
          <span className="panel-number">01 / JOIN US</span>
          <h2>عضویت در باشگاه</h2>
          <p>برای عضویت، نام و ایمیل خود را وارد کن.</p>

          <Form
            endpoint="club"
            button="ثبت عضویت"
            fields={[
              {
                name: 'name',
                label: 'نام و نام خانوادگی',
                placeholder: 'مثلاً مهدی نعیمی',
              },
              {
                name: 'email',
                label: 'آدرس ایمیل',
                type: 'email',
                placeholder: 'name@example.com',
              },
            ]}
          />
        </div>

        <div className="form-panel form-panel-dark">
          <span className="panel-number">02 / YOUR FEEDBACK</span>
          <h2>نظرسنجی مشتریان</h2>
          <p>نظر تو به بهتر شدن تجربه خرید کمک می‌کند.</p>

          <Form
            endpoint="survey"
            button="ثبت نظرسنجی"
            fields={[
              {
                name: 'rating',
                label: 'میزان رضایت شما',
                options: ['عالی', 'خوب', 'متوسط', 'ضعیف'],
              },
              {
                name: 'comment',
                label: 'نظر یا پیشنهاد شما',
                type: 'textarea',
                placeholder: 'نظرت را اینجا بنویس...',
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
}