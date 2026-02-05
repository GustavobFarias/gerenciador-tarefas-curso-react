import { ChevronLeftIcon } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Title from "../Components/Title"

function TaskPage() {
    const [ SearchParams ] = useSearchParams();
    const title = SearchParams.get("title")
    const description = SearchParams.get("description")
    const navigate = useNavigate();

    return (
        <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
        <div className="w-[500px] space-y-4">
            <div className="flex justify-center relative mb-6">
                <button 
                    onClick={() => navigate('/')}
                    className="absolute left-0 top-2 botton-8 text-slate-100 cursor-pointer"
                >
                    <ChevronLeftIcon />
                </button>
                <Title>
                Detalhes da Tarefa
                </Title>
            </div>
            <div className="bg-slate-200 p-4 rounded-md">
                <h2 className="text-xl font-bold text-slate-600">{title}</h2>
                <p className="text-slate-600">{description}</p>
            </div>
        </div>
    </div>
    )
}

export default TaskPage;