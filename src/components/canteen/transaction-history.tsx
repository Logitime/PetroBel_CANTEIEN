'use client';

import type { Transaction } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { FileText } from 'lucide-react';

type TransactionHistoryProps = {
  transactions: Transaction[];
  employeeId?: string;
};

export default function TransactionHistory({ transactions, employeeId }: TransactionHistoryProps) {
  return (
    <>
    <Card className="shadow-lg flex-1">
      <CardHeader>
        <div>
          <CardTitle className="font-headline flex items-center gap-2">
            <FileText className="text-primary"/>
            Today's Transactions
          </CardTitle>
          <CardDescription>A log of your meal and service requests for today.</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-64">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service/Meal</TableHead>
                <TableHead className="text-right">Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.length > 0 ? (
                transactions.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="font-medium">{t.mealName}</TableCell>
                    <TableCell className="text-right font-code">
                      {format(t.timestamp, 'HH:mm:ss')}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={2} className="text-center text-muted-foreground h-24">
                    No transactions yet today.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
    </>
  );
}
