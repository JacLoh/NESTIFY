"use client";

import { useState } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InfoIcon, HomeIcon, DollarSignIcon, CheckCircleIcon, XCircleIcon, HelpCircleIcon } from "lucide-react";

interface GrantCalculationResults {
  isEligible: boolean;
  cpfHousingGrant: number;
  enhancedCpfHousingGrant: number;
  proximityHousingGrant: number;
  totalGrant: number;
  reasons: string[];
  incomeEligible: boolean;
  firstTimerEligible: boolean;
  is2To4Room: boolean;
  is5RoomOrLarger: boolean;
}

export default function FinanceManagementPage() {
  const [individualRole, setIndividualRole] = useState<string>("");
  const [monthlyIncome, setMonthlyIncome] = useState<number | string>("");
  const [isFirstTimeBuyer, setIsFirstTimeBuyer] = useState<string>("");
  const [numberOfRooms, setNumberOfRooms] = useState<string>("");
  const [proximityFromFamily, setProximityFromFamily] = useState<string>("");
  const [showResults, setShowResults] = useState<boolean>(false);
  const [calculationResults, setCalculationResults] = useState<GrantCalculationResults | null>(null);

  const handleIndividualRoleChange = (value: string) => {
    setIndividualRole(value);
    setShowResults(false);
  };
  
  const isIncomeCeilingExceeded = () => {
    const income = Number(monthlyIncome);
    if (individualRole === "family") {
      return income > 14000;
    } else if (individualRole === "single") {
      return income > 7000;
    }
    return false;
  };

  const handleIncomeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMonthlyIncome(e.target.value === "" ? "" : Number(e.target.value));
    setShowResults(false);
  };
  
  const handleFirstTimeBuyerChange = (value: string) => {
    setIsFirstTimeBuyer(value);
    setShowResults(false);
  };
  
  const handleNumberOfRooms = (value: string) => {
    setNumberOfRooms(value);
    setShowResults(false);
  };
  
  const handleProximityFromFamily = (value: string) => {
    setProximityFromFamily(value);
    setShowResults(false);
  };

  const calculateGrantEligibility = () => {
    // Initialize results object
    const results = {
      isEligible: false,
      cpfHousingGrant: 0,
      enhancedCpfHousingGrant: 0,
      proximityHousingGrant: 0,
      totalGrant: 0,
      reasons: [] as string[],
      incomeEligible: false,
      firstTimerEligible: false,
      is2To4Room: false,
      is5RoomOrLarger: false,
    };

    // Check if all required fields are filled
    if (!individualRole || monthlyIncome === "" || !isFirstTimeBuyer || !numberOfRooms) {
      results.reasons.push("Please fill in all required fields");
      setCalculationResults(results);
      setShowResults(true);
      return;
    }

    // Convert monthly income to number
    const income = Number(monthlyIncome);
    
    // Check if flat is 2-4 room or 5-room and larger
    results.is2To4Room = ["2_Room", "3-Room", "4-Room"].includes(numberOfRooms);
    results.is5RoomOrLarger = ["5-Room", "Larger-Flat"].includes(numberOfRooms);

    // Check first-timer eligibility
    results.firstTimerEligible = isFirstTimeBuyer === "yes";
    if (!results.firstTimerEligible) {
      results.reasons.push("You must be a first-timer to be eligible for these grants");
    }

    // Calculate based on individual role (Family or Single)
    if (individualRole === "family") {
      // Check income eligibility for family
      results.incomeEligible = income <= 14000;
      if (!results.incomeEligible) {
        results.reasons.push("Family monthly income exceeds $14,000 limit");
      }

      // Calculate CPF Housing Grant for first-timer family
      if (results.firstTimerEligible && results.incomeEligible) {
        if (results.is2To4Room) {
          results.cpfHousingGrant = 80000;
        } else if (results.is5RoomOrLarger) {
          results.cpfHousingGrant = 50000;
        }
      }

      // Calculate Enhanced CPF Housing Grant for family based on income brackets
      if (results.firstTimerEligible && results.incomeEligible) {
        if (income <= 1500) {
          results.enhancedCpfHousingGrant = 80000;
        } else if (income <= 2000) {
          results.enhancedCpfHousingGrant = 75000;
        } else if (income <= 2500) {
          results.enhancedCpfHousingGrant = 70000;
        } else if (income <= 3000) {
          results.enhancedCpfHousingGrant = 65000;
        } else if (income <= 3500) {
          results.enhancedCpfHousingGrant = 60000;
        } else if (income <= 4000) {
          results.enhancedCpfHousingGrant = 55000;
        } else if (income <= 4500) {
          results.enhancedCpfHousingGrant = 50000;
        } else if (income <= 5000) {
          results.enhancedCpfHousingGrant = 45000;
        } else if (income <= 5500) {
          results.enhancedCpfHousingGrant = 40000;
        } else if (income <= 6000) {
          results.enhancedCpfHousingGrant = 35000;
        } else if (income <= 6500) {
          results.enhancedCpfHousingGrant = 30000;
        } else if (income <= 7000) {
          results.enhancedCpfHousingGrant = 25000;
        } else if (income <= 7500) {
          results.enhancedCpfHousingGrant = 20000;
        } else if (income <= 8000) {
          results.enhancedCpfHousingGrant = 15000;
        } else if (income <= 8500) {
          results.enhancedCpfHousingGrant = 10000;
        } else if (income <= 9000) {
          results.enhancedCpfHousingGrant = 5000;
        }
      }
    } else if (individualRole === "single") {
      // Check income eligibility for single
      results.incomeEligible = income <= 7000;
      if (!results.incomeEligible) {
        results.reasons.push("Single monthly income exceeds $7,000 limit");
      }

      // Calculate CPF Housing Grant for first-timer single
      if (results.firstTimerEligible && results.incomeEligible) {
        if (results.is2To4Room) {
          results.cpfHousingGrant = 40000;
        } else if (results.is5RoomOrLarger) {
          results.cpfHousingGrant = 25000;
        }
      }

      // Calculate Enhanced CPF Housing Grant for single based on income brackets
      if (results.firstTimerEligible && results.incomeEligible) {
        if (income <= 750) {
          results.enhancedCpfHousingGrant = 40000;
        } else if (income <= 1000) {
          results.enhancedCpfHousingGrant = 37500;
        } else if (income <= 1250) {
          results.enhancedCpfHousingGrant = 35000;
        } else if (income <= 1500) {
          results.enhancedCpfHousingGrant = 32500;
        } else if (income <= 1750) {
          results.enhancedCpfHousingGrant = 30000;
        } else if (income <= 2000) {
          results.enhancedCpfHousingGrant = 27500;
        } else if (income <= 2250) {
          results.enhancedCpfHousingGrant = 25000;
        } else if (income <= 2500) {
          results.enhancedCpfHousingGrant = 22500;
        } else if (income <= 2750) {
          results.enhancedCpfHousingGrant = 20000;
        } else if (income <= 3000) {
          results.enhancedCpfHousingGrant = 17500;
        } else if (income <= 3250) {
          results.enhancedCpfHousingGrant = 15000;
        } else if (income <= 3500) {
          results.enhancedCpfHousingGrant = 12500;
        } else if (income <= 3750) {
          results.enhancedCpfHousingGrant = 10000;
        } else if (income <= 4000) {
          results.enhancedCpfHousingGrant = 7500;
        } else if (income <= 4250) {
          results.enhancedCpfHousingGrant = 5000;
        } else if (income <= 4500) {
          results.enhancedCpfHousingGrant = 2500;
        }
      }
    }

    // Calculate Proximity Housing Grant
    if (proximityFromFamily === "live-with-family") {
      results.proximityHousingGrant = individualRole === "family" ? 30000 : 15000;
    } else if (proximityFromFamily === "within-4km-of-family") {
      results.proximityHousingGrant = individualRole === "family" ? 20000 : 10000;
    } else if (proximityFromFamily === "both") {
      results.proximityHousingGrant = individualRole === "family" ? 30000 : 15000;
    }

    // Calculate total grant amount
    results.totalGrant = results.cpfHousingGrant + results.enhancedCpfHousingGrant + results.proximityHousingGrant;
    
    // Determine overall eligibility
    results.isEligible = results.totalGrant > 0;
    
    // If not eligible but no reasons provided yet, add a generic reason
    if (!results.isEligible && results.reasons.length === 0) {
      results.reasons.push("Based on the information provided, you are not eligible for any housing grants");
    }

    setCalculationResults(results);
    setShowResults(true);
  };

  const formatCurrency = (amount: number) => {
    return `S$${amount.toLocaleString()}`;
  };

  return (
    <div className="container mx-auto py-8 px-4 md:px-8 max-w-5xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-[#0d263b] mb-2">
          Housing Grant Eligibility Calculator
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Find out what housing grants you may be eligible for when purchasing a resale HDB flat in Singapore.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="shadow-md">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 border-b">
              <CardTitle className="flex items-center gap-2 text-[#0d263b]">
                <HomeIcon className="h-5 w-5" />
                Grant Eligibility Assessment
              </CardTitle>
              <CardDescription>
                Please fill in the details below to check your eligibility for housing grants
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div className="space-y-2">
                  <label
                    htmlFor="individualRole"
                    className="block text-sm font-medium text-[#0d263b] flex items-center gap-1"
                  >
                    <InfoIcon className="h-4 w-4 text-blue-500" />
                    Are you purchasing a home as an individual or for a family/couple?
                  </label>
                  <Select value={individualRole} onValueChange={handleIndividualRoleChange}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">Individual</SelectItem>
                      <SelectItem value="family">Family/Couple</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="monthlyIncome"
                    className="block text-sm font-medium text-[#0d263b] flex items-center gap-1"
                  >
                    <DollarSignIcon className="h-4 w-4 text-blue-500" />
                    What is your current monthly household income?
                  </label>
                  <Input
                    type="number"
                    id="monthlyIncome"
                    value={monthlyIncome}
                    onChange={handleIncomeChange}
                    className="w-full"
                    placeholder="Enter your monthly income"
                  />
                  <p className={`text-xs ${isIncomeCeilingExceeded() ? 'text-red-500 font-medium' : 'text-gray-500'}`}>
                    {individualRole === "family" 
                      ? "Family income ceiling: S$14,000" 
                      : individualRole === "single" 
                        ? "Single income ceiling: S$7,000" 
                        : "Income ceiling depends on your purchase type"}
                    {isIncomeCeilingExceeded() && (
                      <span className="block mt-1">
                        ⚠️ Your income exceeds the ceiling. You are not eligible for housing grants.
                      </span>
                    )}
                  </p>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="firstTimeBuyer"
                    className="block text-sm font-medium text-[#0d263b] flex items-center gap-1"
                  >
                    <CheckCircleIcon className="h-4 w-4 text-blue-500" />
                    Are you a first-timer individual/family?
                  </label>
                  <Alert className="bg-blue-50 text-sm">
                    <AlertTitle className="text-sm font-medium">First-timer definition:</AlertTitle>
                    <AlertDescription className="text-xs">
                      {individualRole === "single" ? (
                        <span>A Singapore Citizen who has not enjoyed any housing subsidies before, with no ownership/interest in private properties in the last 30 months prior to flat application.</span>
                      ) : (
                        <span>A family/couple with at least 2 Singapore Citizens, or 1 Singapore Citizen & 1 Permanent Resident, who have not enjoyed any housing subsidies before, with no ownership/interest in private properties in the last 30 months prior to flat application.</span>
                      )}
                    </AlertDescription>
                  </Alert>
                  <Select
                    value={isFirstTimeBuyer}
                    onValueChange={handleFirstTimeBuyerChange}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="numberOfRooms"
                    className="block text-sm font-medium text-[#0d263b] flex items-center gap-1"
                  >
                    <HomeIcon className="h-4 w-4 text-blue-500" />
                    What type of flat are you looking to buy?
                  </label>
                  <Select value={numberOfRooms} onValueChange={handleNumberOfRooms}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2_Room">2-Room Flat</SelectItem>
                      <SelectItem value="3-Room">3-Room Flat</SelectItem>
                      <SelectItem value="4-Room">4-Room Flat</SelectItem>
                      <SelectItem value="5-Room">5-Room Flat</SelectItem>
                      <SelectItem value="Larger-Flat">Larger Flat</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="proximityFromFamily"
                    className="block text-sm font-medium text-[#0d263b] flex items-center gap-1"
                  >
                    <HelpCircleIcon className="h-4 w-4 text-blue-500" />
                    Are you planning to:
                  </label>
                  <Select
                    value={proximityFromFamily}
                    onValueChange={handleProximityFromFamily}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="within-4km-of-family">Buy a house within 4km of your parents or children</SelectItem>
                      <SelectItem value="live-with-family">Live with your parents or children in this house</SelectItem>
                      <SelectItem value="both">Both</SelectItem>
                      <SelectItem value="none">None of the above</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex justify-center border-t pt-6 bg-gray-50">
              <Button 
                className={`${isIncomeCeilingExceeded() ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#0061e0] hover:bg-blue-700'} text-white px-8 py-2 rounded-md`}
                onClick={calculateGrantEligibility}
                disabled={isIncomeCeilingExceeded()}
              >
                Calculate Eligibility
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="lg:col-span-1">
          {showResults && calculationResults && (
            <Card className={`shadow-md ${calculationResults.isEligible ? 'border-green-200' : 'border-red-200'}`}>
              <CardHeader className={`${calculationResults.isEligible ? 'bg-gradient-to-r from-green-50 to-green-100' : 'bg-gradient-to-r from-red-50 to-red-100'} border-b`}>
                <CardTitle className="flex items-center gap-2 text-[#0d263b]">
                  {calculationResults.isEligible ? (
                    <>
                      <CheckCircleIcon className="h-5 w-5 text-green-600" />
                      Grant Eligibility Results
                    </>
                  ) : (
                    <>
                      <XCircleIcon className="h-5 w-5 text-red-600" />
                      Grant Eligibility Results
                    </>
                  )}
                </CardTitle>
                <CardDescription>
                  {calculationResults.isEligible 
                    ? "Based on your inputs, you may be eligible for the following grants" 
                    : "Based on your inputs, you may not be eligible for housing grants"}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {calculationResults.reasons.length > 0 && !calculationResults.isEligible && (
                  <Alert className="mb-4 bg-red-50 border-red-200">
                    <AlertTitle className="text-sm font-medium text-red-800">Not Eligible</AlertTitle>
                    <AlertDescription className="text-xs text-red-700">
                      <ul className="list-disc pl-4 space-y-1 mt-1">
                        {calculationResults.reasons.map((reason: string, index: number) => (
                          <li key={index}>{reason}</li>
                        ))}
                      </ul>
                    </AlertDescription>
                  </Alert>
                )}

                {calculationResults.isEligible && (
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="text-lg font-bold text-blue-800 mb-1">Total Grant Amount</div>
                      <div className="text-2xl font-bold text-blue-900">{formatCurrency(calculationResults.totalGrant)}</div>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-3">
                      <h3 className="font-medium text-sm text-gray-700">Grant Breakdown:</h3>
                      
                      {calculationResults.cpfHousingGrant > 0 && (
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">CPF Housing Grant</Badge>
                          </div>
                          <div className="font-medium">{formatCurrency(calculationResults.cpfHousingGrant)}</div>
                        </div>
                      )}
                      
                      {calculationResults.enhancedCpfHousingGrant > 0 && (
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Enhanced CPF Housing Grant</Badge>
                          </div>
                          <div className="font-medium">{formatCurrency(calculationResults.enhancedCpfHousingGrant)}</div>
                        </div>
                      )}
                      
                      {calculationResults.proximityHousingGrant > 0 && (
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">Proximity Housing Grant</Badge>
                          </div>
                          <div className="font-medium">{formatCurrency(calculationResults.proximityHousingGrant)}</div>
                        </div>
                      )}
                    </div>
                    
                    <Separator />
                    
                    <div className="text-xs text-gray-500">
                      <p>Note: This is an estimate based on the information provided. Actual grant eligibility will be determined by HDB during your application process.</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {!showResults && (
            <Card className="shadow-md h-full flex flex-col justify-center bg-gradient-to-r from-blue-50 to-blue-100">
              <CardContent className="pt-6 text-center">
                <div className="flex justify-center mb-4">
                  <HomeIcon className="h-16 w-16 text-blue-400" />
                </div>
                <h3 className="text-lg font-medium text-[#0d263b] mb-2">Your Results Will Appear Here</h3>
                <p className="text-sm text-gray-600">
                  Fill in the form and click "Calculate Eligibility" to see what housing grants you may qualify for.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
