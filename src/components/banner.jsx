import { ArrowRightIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Banner() {


    const navigate = useNavigate()
    return (
        <div className="flex w-full flex-wrap items-center justify-center bg-linear-to-r from-violet-500 to-violet-100 py-2 text-center font-medium text-white">
            <p>Master the Stock Market with 15 Years of Real Experience</p>
            <button onClick={()=> navigate('/form')} className="ml-3 flex items-center gap-1 rounded-md bg-white px-3 py-1 text-violet-600 transition hover:bg-slate-200 active:scale-95">
                Apply Now
                <ArrowRightIcon className="size-3.5" />
            </button>
        </div>
    );
}