"use client";

import { useState } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import React from "react";

export default function FinanceManagementPage() {
  const [isFirstTimeBuyer, setIsFirstTimeBuyer] = useState<string>("");
  const [monthlyIncome, setMonthlyIncome] = useState<number>(0);
  const [householdSize, setHouseholdSize] = useState<number>(1);
  const [maritalStatus, setMaritalStatus] = useState<string>("");
  const [childrenBelow18, setChildrenBelow18] = useState<number>(0);

  const handleFirstTimeBuyerChange = (value: string) => {
    setIsFirstTimeBuyer(value);
  };
  const handleIncomeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMonthlyIncome(Number(e.target.value));
  };

  const handleHouseholdSizeChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setHouseholdSize(Number(e.target.value));
  };

  const handleMaritalStatusChange = (value: string) => {
    setMaritalStatus(value);
  };

  const handleChildrenBelow18Change = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setChildrenBelow18(Number(e.target.value));
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold text-[#0d263b] mb-6">
        Finance Management
      </h1>

      <div className="mb-4">
        <label
          htmlFor="monthlyIncome"
          className="block text-sm font-medium text-[#0d263b]"
        >
          Monthly Income
        </label>
        <input
          type="number"
          id="monthlyIncome"
          value={monthlyIncome}
          onChange={handleIncomeChange}
          className="mt-1 p-2 border rounded"
          placeholder="Enter your monthly income"
        />
      </div>

      <div className="mb-4">
        <label
          htmlFor="householdSize"
          className="block text-sm font-medium text-[#0d263b]"
        >
          Household Size
        </label>
        <input
          type="number"
          id="householdSize"
          value={householdSize}
          onChange={handleHouseholdSizeChange}
          className="mt-1 p-2 border rounded"
          placeholder="Enter your household size"
        />
      </div>

      {/* First-time Buyer */}
      <div className="mb-4">
        <label
          htmlFor="firstTimeBuyer"
          className="block text-sm font-medium text-[#0d263b]"
        >
          Are you a first-time homebuyer?
        </label>
        <Select
          value={isFirstTimeBuyer}
          onValueChange={handleFirstTimeBuyerChange}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="yes">Yes</SelectItem>
            <SelectItem value="no">No</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Marital Status */}
      <div className="mb-4">
        <label
          htmlFor="maritalStatus"
          className="block text-sm font-medium text-[#0d263b]"
        >
          Marital Status
        </label>
        <Select value={maritalStatus} onValueChange={handleMaritalStatusChange}>
          <SelectTrigger>
            <SelectValue placeholder="Select an option" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="single">Single</SelectItem>
            <SelectItem value="married">Married</SelectItem>
            <SelectItem value="divorced">Divorced</SelectItem>
            <SelectItem value="widowed">Widowed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="mb-4">
        <label
          htmlFor="childrenBelow18"
          className="block text-sm font-medium text-[#0d263b]"
        >
          Number of children under 18
        </label>
        <input
          type="number"
          id="childrenBelow18"
          value={childrenBelow18}
          onChange={handleChildrenBelow18Change}
          className="mt-1 p-2 border rounded"
          placeholder="Enter the number of children under 18"
        />
      </div>

      <div className="mb-6">
        <button
          className="px-4 py-2 bg-[#0061e0] text-white rounded"
          onClick={() =>
            console.log({
              monthlyIncome,
              householdSize,
              isFirstTimeBuyer,
              maritalStatus,
              childrenBelow18,
            })
          }
        >
          Submit
        </button>
      </div>
    </div>
  );
}