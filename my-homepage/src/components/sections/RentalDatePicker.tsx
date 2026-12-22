"use client";

import { useState } from "react";
import { RENTAL_DATES, RENTAL_MONTH, RENTAL_PICKUP_DAYS_BEFORE, RENTAL_RETURN_DAYS_AFTER } from "@/constants";
import { cn } from "@/utils";

export function RentalDatePicker() {
  const [selectedDay, setSelectedDay] = useState(12);
  const selected = RENTAL_DATES.find((date) => date.day === selectedDay);

  return (
    <div className="w-full max-w-[430px] rounded-md bg-white px-[26px] pb-[22px] pt-[26px] text-ink">
      <p className="text-[11.5px] font-semibold uppercase leading-4 tracking-[0.2em] text-gold-600">Check your event date</p>
      <div className="mt-3.5 grid grid-cols-4 gap-2" role="group" aria-label="Event date">
        {RENTAL_DATES.map(({ weekday, day, available }) => {
          const isSelected = day === selectedDay;
          return (
            <button
              key={day}
              type="button"
              disabled={!available}
              aria-pressed={isSelected}
              onClick={() => setSelectedDay(day)}
              className={cn(
                "flex h-14 flex-col items-center justify-center rounded-[4px] border transition-colors",
                isSelected && "border-gold-600 bg-gold-600 text-white",
                !isSelected && available && "border-n-300 bg-white text-ink hover:border-gold-600",
                !available && "cursor-not-allowed border-n-300 bg-n-50 text-n-400",
              )}
            >
              <span className="text-[10px] font-medium uppercase leading-4 tracking-[0.16em]">{weekday}</span>
              <span className="font-display text-xl font-semibold leading-[22px]">{day}</span>
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-3.5 border-t border-dashed border-n-300 pt-3 text-sm leading-[22px]">
        {selected?.available
          ? `Available. Pick up from ${RENTAL_MONTH} ${selectedDay - RENTAL_PICKUP_DAYS_BEFORE}, return by ${RENTAL_MONTH} ${selectedDay + RENTAL_RETURN_DAYS_AFTER}. Fitting included.`
          : "Sorry, that date is fully booked. Please choose another."}
      </p>
    </div>
  );
}
