import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';

function UserDistributionChart() 
{
    // Dummy data for user distribution
    const userData = [
        { name: 'Total Parents', value: 1575, color: '#ff9800' },
        { name: 'Total Learners', value: 1678, color: '#4caf50' },
        { name: 'Staff', value: 85, color: '#ffc107' },
        { name: 'Admin', value: 45, color: '#2196f3' },
        { name: 'Super Admin', value: 25, color: '#9c27b0' }
    ];

    // Custom legend renderer
    const renderLegend = (props) => 
    {
        const { payload } = props;
        
        return (
            <Box sx={{ mt: 2 }}>
                {payload.map((entry, index) => (
                    <Box 
                        key={index}
                        sx={{ 
                            display: 'flex', 
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            mb: 1.5
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Box 
                                sx={{ 
                                    width: 10, 
                                    height: 10, 
                                    borderRadius: '50%', 
                                    bgcolor: entry.color 
                                }} 
                            />
                            <Typography variant="body2" sx={{ color: '#666' }}>
                                {entry.value}
                            </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {entry.payload.value}
                        </Typography>
                    </Box>
                ))}
            </Box>
        );
    };

    return (
        <Card sx={{ boxShadow: '0 1px 3px rgba(0,0,0,0.05)', borderRadius: 2 }}>
            <CardContent>
                {/* Chart Header */}
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                    User Distribution
                </Typography>

                {/* Donut Chart */}
                <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                        <Pie
                            data={userData}
                            cx="50%"
                            cy="50%"
                            innerRadius={70}
                            outerRadius={100}
                            paddingAngle={2}
                            dataKey="value"
                        >
                            {userData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>

                {/* Custom Legend */}
                {renderLegend({ payload: userData.map(item => ({ 
                    value: item.name, 
                    color: item.color,
                    payload: item
                })) })}
            </CardContent>
        </Card>
    );
}

export default UserDistributionChart;