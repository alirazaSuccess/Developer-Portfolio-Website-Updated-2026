import '../App.css';
import { useEffect, useRef } from 'react';
export const Contact = () => {
  const formRef = useRef(null);

  useEffect(() => {
    const form = formRef.current;
    const handleSubmit = () => {
      setTimeout(() => {
        form.reset(); // Clear the form after submission
      }, 1000); // Give Web3Forms enough time to send the data
    };

    form?.addEventListener('submit', handleSubmit);

    return () => {
      form?.removeEventListener('submit', handleSubmit);
    };
  }, []);
  return (
    <form action="https://api.web3forms.com/submit" method="POST">
      <div id="contact" className="px-4 py-8 md:px-8 md:py-12 lg:px-16 lg:py-24">
        <span className="block text-center text-2xl md:text-4xl font-bold text-dark">
          CONTACT
          <span className='text-[#14FF6aE8]'>&nbsp;ME</span>
        </span>
        <div className="flex flex-col items-center mt-6">
          <div className='space-y-5 w-full max-w-lg'>
            <input type="hidden" name="access_key" value="6f1724df-bcc4-4b8f-b712-9803fb4de7ea" />
            <input
              type="text"
              name="name"
              placeholder='NAME'
              className='w-full h-12 bg-transparent border-2 border-[#14FF6aE8] rounded-lg focus:outline-none placeholder:text-white px-4 Placeholder-text'
              required
            />
            <input
              type="email"
              name="email"
              placeholder='EMAIL'
              className='w-full h-12 bg-transparent border-2 border-[#14FF6aE8] rounded-lg focus:outline-none placeholder:text-white px-4 Placeholder-text '
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder='PHONE'
              className='w-full h-12 bg-transparent border-2 border-[#14FF6aE8] rounded-lg focus:outline-none placeholder:text-white px-4 Placeholder-text'
              required
            />
            <input
              type="text"
              name="subject"
              placeholder='SUBJECT'
              className='w-full h-12 bg-transparent border-2 border-[#14FF6aE8] rounded-lg focus:outline-none placeholder:text-white px-4 Placeholder-text'
              required
            />
            <textarea
              name="message"
              className="w-full h-[200px] p-4 border-2 border-[#14FF6aE8] rounded-md bg-transparent focus:outline-none placeholder:text-white Placeholder-text"
              placeholder="MESSAGE"
            ></textarea>
            <div className='flex justify-center'>
              <button
                type="submit"
                className={`relative overflow-hidden w-full max-w-xs h-10 border-2 rounded-full text-[16px] md:text-[18px]
               border-[#14FF6aE8] text-[#14FF6aE8] hover:bg-[#14FF6aE8] hover:text-white cursor-pointer px-4 z-10 cursor
                transition-all duration-1000 group`}
              >
                <span className="relative z-20 ">
                  SUBMIT
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};
