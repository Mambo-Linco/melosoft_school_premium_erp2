import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    Legend, 
    ResponsiveContainer 
} from 'recharts';

function FinancialPerformanceChart() 
{
    // Dummy financial data for the chart
    const financialData = [
        { month: 'Jan', income: 70000, expenses: 32000 },
        { month: 'Feb', income: 62000, expenses: 30000 },
        { month: 'Mar', income: 85000, expenses: 35000 },
        { month: 'Apr', income: 78000, expenses: 33000 },
        { month: 'May', income: 105000, expenses: 38000 },
        { month: 'Jun', income: 124500, expenses: 45200 }
    ];

    return (
        <Card sx={{ boxShadow: '0 1px 3px rgba(0,0,0,0.05)', borderRadius: 2 }}>
            <CardContent>
                {/* Chart Header */}
                <Box sx={{ mb: 3 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                        Financial Performance Overview
                    </Typography>
                    
                    {/* Legend */}
                    <Box sx={{ display: 'flex', gap: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box 
                                sx={{ 
                                    width: 12, 
                                    height: 12, 
                                    borderRadius: '50%', 
                                    bgcolor: '#1976d2' 
                                }} 
                            />
                            <Typography variant="body2" sx={{ color: '#666' }}>
                                Income
                            </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box 
                                sx={{ 
                                    width: 12, 
                                    height: 12, 
                                    borderRadius: '50%', 
                                    bgcolor: '#f44336' 
                                }} 
                            />
                            <Typography variant="body2" sx={{ color: '#666' }}>
                                Expenses
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                {/* Bar Chart */}
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={financialData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis 
                            dataKey="month" 
                            tick={{ fontSize: 12 }}
                            axisLine={{ stroke: '#e0e0e0' }}
                        />
                        <YAxis 
                            tick={{ fontSize: 12 }}
                            axisLine={{ stroke: '#e0e0e0' }}
                            tickFormatter={(value) => `$${value / 1000}k`}
                        />
                        <Tooltip 
                            formatter={(value) => `$${value.toLocaleString()}`}
                            contentStyle={{ borderRadius: 8, border: '1px solid #e0e0e0' }}
                        />
                        <Bar dataKey="income" fill="#1976d2" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="expenses" fill="#f44336" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}

export default FinancialPerformanceChart;