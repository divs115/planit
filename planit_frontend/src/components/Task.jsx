const Task = ({ content }) => {
    return (
        <div className="bg-white/40 min-h-[100px] rounded-[2rem] border border-white/20 shadow-sm p-4 mb-4">
            <p className="text-slate-700 font-medium">{content}</p>
        </div>
    );
};

export default Task;