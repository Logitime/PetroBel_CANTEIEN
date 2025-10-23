'use client';

import type { Transaction } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';
import { Button } from '../ui/button';
import { Bot, FileText, Loader2 } from 'lucide-react';
import { summarizeTransactionHistory } from '@/ai/flows/summarize-transaction-history';
import { useState } from 'react';
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel } from '../ui/alert-dialog';

type TransactionHistoryProps = {
  transactions: Transaction[];
  employeeId?: string;
};

export default function TransactionHistory({ transactions, employeeId }: TransactionHistoryProps) {
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);

  const handleSummarize = async () => {
    if (!employeeId || transactions.length === 0) return;
    setIsSummarizing(true);
    try {
      const historyString = transactions.map(t => `${t.mealName} at ${format(t.timestamp, 'HH:mm')}`).join('\n');
      const result = await summarizeTransactionHistory({
        employeeId,
        transactionHistory: historyString,
      });
      setSummary(result.summary);
    } catch (error) {
      console.error("Failed to generate summary:", error);
      setSummary("Sorry, we couldn't generate a summary at this time.");
    } finally {
      setIsSummarizing(false);
    }
  };

  return (
    <>
    <Card className="shadow-lg flex-1">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline flex items-center gap-2">
            <FileText className="text-primary"/>
            Today's Transactions
          </CardTitle>
          <CardDescription>A log of your meal and service requests for today.</CardDescription>
        </div>
        <Button onClick={handleSummarize} disabled={isSummarizing || transactions.length === 0} size="sm">
          {isSummarizing ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Bot className="mr-2 h-4 w-4" />
          )}
          Summarize
        </Button>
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
    {summary && (
      <AlertDialog open={!!summary} onOpenChange={(open) => !open && setSummary(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 font-headline"><Bot className="text-primary"/> AI Summary of Your Activity</AlertDialogTitle>
            <AlertDialogDescription className="pt-4 text-foreground text-base leading-relaxed">
              {summary}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Close</AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    )}
    </>
  );
}
