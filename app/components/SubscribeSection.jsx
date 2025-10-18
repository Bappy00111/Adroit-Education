import React from 'react';
import NewsletterForm from './NewsletterForm';

const SubscribeSection = () => {
  return (
    <div className='py-[150px] ' style={{backgroundImage: 'url("https://adroit.education/images/subscribe-bg.png")', backgroundSize: 'cover', backgroundPosition: 'center'}}>
      <div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 '>
        <NewsletterForm />
      </div>
    </div>
  );
};

export default SubscribeSection;
