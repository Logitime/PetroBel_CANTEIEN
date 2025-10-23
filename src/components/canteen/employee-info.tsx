'use client';

import type { Employee } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { LogOut, CreditCard, User } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

type EmployeeInfoProps = {
  employee: Employee | null;
  onLogout: () => void;
};

export default function EmployeeInfo({ employee, onLogout }: EmployeeInfoProps) {
  if (!employee) {
    return (
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <User className="text-muted-foreground" />
            Employee Information
          </CardTitle>
          <CardDescription>Scan your face to see your details.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center text-center p-8">
            <Skeleton className="h-24 w-24 rounded-full" />
            <Skeleton className="h-6 w-40 mt-4" />
            <Skeleton className="h-4 w-32 mt-2" />
        </CardContent>
      </Card>
    );
  }

  const initials = employee.name
    .split(' ')
    .map((n) => n[0])
    .join('');

  return (
    <Card className="shadow-lg animate-in fade-in-50 duration-500">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <User className="text-primary" />
            Employee Information
        </CardTitle>
        <CardDescription>Welcome back, {employee.name.split(' ')[0]}!</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center text-center gap-4">
        <Avatar className="w-24 h-24 border-4 border-primary/50">
          <AvatarImage src={employee.avatarUrl} alt={employee.name} />
          <AvatarFallback className="text-3xl bg-muted">{initials}</AvatarFallback>
        </Avatar>
        <div>
            <p className="text-2xl font-bold font-headline">{employee.name}</p>
            <p className="text-muted-foreground">ID: {employee.id}</p>
        </div>
        <div className="flex items-center gap-2 text-lg font-medium text-primary">
            <CreditCard />
            <span>{employee.credits} Meal Credits</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={onLogout} variant="outline" className="w-full">
          <LogOut className="mr-2 h-4 w-4" />
          End Session
        </Button>
      </CardFooter>
    </Card>
  );
}
