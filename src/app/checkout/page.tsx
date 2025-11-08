import CheckoutProducts from '@/src/components/home/CheckoutProducts';
import CheckoutForm from '@/src/form/CheckoutForm';
import React from 'react';

const page = () => {
    return (
        <div className='px-30 py-6'>
            <div className='grid grid-cols-2 gap-12'>
                <CheckoutForm/>
                <div>
                   <CheckoutProducts/>
                </div>
            </div>
        </div>
    );
};

export default page;