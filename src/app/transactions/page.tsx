'use client';

import { useState, useMemo } from 'react';
import CanteenHeader from '@/components/canteen/header';
import { useTransactions } from '@/context/TransactionContext';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { Search } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MEALS, EMPLOYEES } from '@/lib/data';

export default function TransactionsPage() {
  const { transactions } = useTransactions();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMeal, setSelectedMeal] = useState('all');
  const [selectedEmployee, setSelectedEmployee] = useState('all');

  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((t) => {
        if (selectedEmployee !== 'all' && t.employeeId !== selectedEmployee) {
          return false;
        }
        if (selectedMeal !== 'all' && t.mealId !== selectedMeal) {
          return false;
        }
        if (searchTerm) {
          const search = searchTerm.toLowerCase();
          return (
            t.employeeName.toLowerCase().includes(search) ||
            t.mealName.toLowerCase().includes(search)
          );
        }
        return true;
      })
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }, [transactions, searchTerm, selectedMeal, selectedEmployee]);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <CanteenHeader />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-3xl">All Transactions</CardTitle>
              <CardDescription>Search and filter through all meal and service requests.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by employee or meal..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                  <SelectTrigger className="w-full md:w-[200px]">
                    <SelectValue placeholder="Filter by Employee" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Employees</SelectItem>
                    {EMPLOYEES.map(emp => (
                      <SelectItem key={emp.id} value={emp.id}>{emp.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={selectedMeal} onValueChange={setSelectedMeal}>
                  <SelectTrigger className="w-full md:w-[200px]">
                    <SelectValue placeholder="Filter by Meal/Service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Meals/Services</SelectItem>
                     {MEALS.map(meal => (
                      <SelectItem key={meal.id} value={meal.id}>{meal.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <ScrollArea className="h-[60vh]">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Service/Meal</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Time</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTransactions.length > 0 ? (
                      filteredTransactions.map((t) => (
                        <TableRow key={t.id}>
                          <TableCell className="font-medium">{t.employeeName}</TableCell>
                          <TableCell>{t.mealName}</TableCell>
                          <TableCell>{format(t.timestamp, 'MMM d, yyyy')}</TableCell>
                          <TableCell className="text-right font-code">
                            {format(t.timestamp, 'HH:mm:ss')}
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} className="text-center text-muted-foreground h-24">
                          No transactions found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
