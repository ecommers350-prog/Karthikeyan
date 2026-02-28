import { MinusIcon, PlusIcon } from 'lucide-react';
import { useState } from 'react';
import SectionTitle from '../components/section-title';

export default function FaqSection() {
    const [isOpen, setIsOpen] = useState(false);
    const data = [
            {
                question: "What is the stock market?",
                answer: "The stock market is a platform where investors buy and sell shares of publicly listed companies to grow their wealth over time.",
            },
            {
                question: "How do I start investing in stocks?",
                answer: "You need a Demat and trading account with a registered broker, complete KYC verification, and then you can begin buying shares through a stock exchange.",
            },
            {
                question: "What is the difference between trading and investing?",
                answer: "Trading focuses on short-term price movements for quick profits, while investing is a long-term strategy aimed at wealth creation through company growth.",
            },
            {
                question: "Is stock market investment risky?",
                answer: "Yes, the stock market involves risks due to price volatility, but proper research, diversification, and risk management can reduce potential losses.",
            },
            {
                question: "What is a Demat account?",
                answer: "A Demat account holds your shares and securities in electronic form, making it safe and convenient to buy, sell, and track investments.",
            },
            {
                question: "How do I choose the right stocks?",
                answer: "Analyze company fundamentals, financial performance, industry trends, and technical indicators before making investment decisions.",
            },
            {
                question: "Can beginners invest in the stock market?",
                answer: "Yes, beginners can start with proper education, small investments, and diversified portfolios such as mutual funds or blue-chip stocks.",
            },
            {
                question: "What are dividends?",
                answer: "Dividends are a portion of a company’s profits distributed to shareholders as a reward for investing in the company.",
            },
];

    return (
        <section className='flex flex-col items-center justify-center mt-40'>
            <SectionTitle title="FAQ's" subtitle="Looking for answers to your frequently asked questions? Check out our FAQ's section below to find." />
            <div className='mx-auto mt-12 w-full max-w-xl'>
                {data.map((item, index) => (
                    <div key={index} className='flex flex-col border-b border-gray-200 bg-white'>
                        <h3 className='flex cursor-pointer items-start justify-between gap-4 py-4 font-medium' onClick={() => setIsOpen(isOpen === index ? null : index)}>
                            {item.question}
                            {isOpen === index ? <MinusIcon className='size-5 text-gray-500' /> : <PlusIcon className='size-5 text-gray-500' />}
                        </h3>
                        <p className={`pb-4 text-sm/6 text-gray-500 ${isOpen === index ? 'block' : 'hidden'}`}>{item.answer}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}