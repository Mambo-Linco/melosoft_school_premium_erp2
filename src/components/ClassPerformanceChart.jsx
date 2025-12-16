import React from 'react';
import { Card, CardContent, Typography, Box, MenuItem, Select } from '@mui/material';
import { 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer 
} from 'recharts';

function ClassPerformanceChart() 
{
    const [selectedTerm, setSelectedTerm] = React.useState('Term 1');

    // Dummy data for class performance
    const performanceData = [
        { grade: 'Grade 1', score: 88 },
        { grade: 'Grade 2', score: 82 },
        { grade: 'Grade 3', score: 90 },
        { grade: 'Grade 4', score: 78 },
        { grade: 'Grade 5', score: 95 },
        { grade: 'Grade 6', score: 85 },
        { grade: 'Form 1', score: 75 },
        { grade: 'Form 2', score: 72 },
        { grade: 'Form 3', score: 80 },
        { grade: 'Form 4', score: 92 }
    ];

    const handleTermChange = (event) => 
    {
        setSelectedTerm(event.target.value);
    };

    return (
        <Card sx={{ boxShadow: '0 1px 3px rgba(0,0,0,0.05)', borderRadius: 2 }}>
            <CardContent>
                {/* Chart Header with Dropdown */}
                <Box 
                    sx={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        mb: 3 
                    }}
                >
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Average Class Performance - {selectedTerm}
                    </Typography>
                    
                    {/* Term Selection Dropdown */}
                    <Select
                        value={selectedTerm}
                        onChange={handleTermChange}
                        size="small"
                        sx={{ minWidth: 120 }}
                    >
                        <MenuItem value="Term 1">Term 1</MenuItem>
                        <MenuItem value="Term 2">Term 2</MenuItem>
                        <MenuItem value="Term 3">Term 3</MenuItem>
                    </Select>
                </Box>

                {/* Bar Chart */}
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={performanceData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis 
                            dataKey="grade" 
                            tick={{ fontSize: 12 }}
                            axisLine={{ stroke: '#e0e0e0' }}
                        />
                        <YAxis 
                            domain={[0, 100]}
                            tick={{ fontSize: 12 }}
                            axisLine={{ stroke: '#e0e0e0' }}
                        />
                        <Tooltip 
                            formatter={(value) => `${value}%`}
                            contentStyle={{ borderRadius: 8, border: '1px solid #e0e0e0' }}
                        />
                        <Bar 
                            dataKey="score" 
                            fill="#1976d2" 
                            radius={[4, 4, 0, 0]}
                            maxBarSize={60}
                        />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}

export default ClassPerformanceChart;