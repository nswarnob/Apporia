import { BarChart, Bar, XAxis, YAxis, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { FaStar } from 'react-icons/fa';

const RatingChart = ({ ratings }) => {

  const chartData = [...ratings].reverse();

  return (
    <div className=" p-5 rounded-lg">
      <h2 className="text-2xl font-bold mb-6">Ratings & Reviews</h2>       
      
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData} layout="vertical">
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" width={60} />
            <Tooltip />
            
            <Bar dataKey="count" radius={[0, 8, 8, 0]} fill="#FF8811"  >
             
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      
    </div>
  );
};

export default RatingChart;