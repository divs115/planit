import Task from './Task';

const Stack = ({ title, color, tasks }) => {
  return (
    <div className={`${color} w-96 min-h-[600px] rounded-[3.5rem] p-8 shadow-xl border-2 border-slate-500/10 flex flex-col`}>
      <div className="flex justify-between items-center mb-6 px-2">
        <h3 className="text-2xl font-black tracking-tighter text-slate-600 uppercase italic">
          {title}
        </h3>
        <button className="text-4xl font-light hover:scale-110 transition-transform">+</button>
      </div>
      
      <div className="flex-1">
        {tasks.map(task => (
          <Task key={task.id} content={task.content} />
        ))}
      </div>
    </div>
  );
};

export default Stack;