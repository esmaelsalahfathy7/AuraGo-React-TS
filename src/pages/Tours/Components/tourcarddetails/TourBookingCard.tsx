import { useState } from "react";
import { CalendarDays, Minus, Plus, Zap, CircleCheck } from "lucide-react";
import { useToast } from "../../../../hooks/useToast";

const TourBookingCard = ({ price = 120 }) => {
  const [guests, setGuests] = useState(1);
  const [selectedDate, setSelectedDate] = useState("");
  const [showConfirmation, setShowConfirmation] = useState(false);
  const { handleToastMessage } = useToast();

  const totalPrice = price * guests;

  const increaseGuests = () => {
    setGuests((prev) => Math.min(prev + 1, 10));
  };

  const decreaseGuests = () => {
    setGuests((prev) => Math.max(prev - 1, 1));
  };

  const handleConfirm = () => {
    console.log("Done");
    handleToastMessage("Booking confirmed successfully!", "success");
    setShowConfirmation(false);
  };

  return (
    <>
      <div className="w-full max-w-md rounded-3xl shadow-2xl text-white p-8 bg-[#1a1a1a99] sticky top-20 flex flex-col gap-4">
        {/* Price */}
        <div className="mb-6">
          <p className="text-sm text-text">Starting from</p>

          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-3xl font-bold  ">${price}</span>

            <span className="text-sm text-text">/ person</span>
          </div>
        </div>

        {/* Date */}
        <div className="mb-5">
          <p className="mb-2 text-sm font-medium text-text">Select Date</p>

          <label className="flex cursor-pointer items-center gap-3 rounded-full shadow-2xl shadow-[#0a0b0c] py-2 px-4 bg-[#20201f]">
            <div className="flex h-10 w-10 items-center rounded-lg bg-primary/10">
              <CalendarDays className="shrink-0 text-main" size={20} />
            </div>

            <div className="flex-1">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="mt-1 w-full cursor-pointer border-none bg-transparent p-0 text-sm font-medium  outline-none text-white"
              />
            </div>
          </label>
        </div>

        {/* Guests */}
        <div className="mb-6">
          <p className="mb-2 text-sm font-medium text-text">Guests</p>

          <div className="flex items-center gap-3 rounded-full bg-[#20201f] shadow-2xl shadow-[#0a0b0c]  py-2 px-4">
            <div className="flex h-10 w-10 items-center rounded-lg bg-primary/10">
              <CircleCheck className="text-main" size={20} />
            </div>

            <div className="flex-1">
              <p className="text-sm font-semibold  ">
                {guests} {guests === 1 ? "Guest" : "Guests"}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={decreaseGuests}
                disabled={guests === 1}
                className="cursor-pointer flex h-7 w-7 bg-[#1a1a1a] hover:bg-[#0E0E0E] items-center justify-center rounded-full  transition  disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus size={15} />
              </button>

              <span className="w-5 text-center text-sm font-semibold">
                {guests}
              </span>

              <button
                type="button"
                onClick={increaseGuests}
                disabled={guests === 10}
                className="cursor-pointer flex h-7 w-7 bg-[#1a1a1a] hover:bg-[#0E0E0E] items-center justify-center rounded-full  transition  disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Total */}
        <div className="mb-5 flex items-center justify-between border-t border-gray-100 pt-5">
          <span className="text-base font-medium">Total</span>

          <span className="text-xl font-bold">${totalPrice}</span>
        </div>

        {/* Confirm Button */}
        <button
          type="button"
          className="w-full rounded-full cursor-pointer bg-main py-5 text-sm font-semibold text-white transition hover:opacity-80"
          onClick={() => setShowConfirmation(true)}
        >
          Confirm Booking
        </button>

        {/* Features */}
        <div className="mt-5 flex items-center justify-center gap-6">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Zap size={15} className="text-green-500" />
            <span>Instant Booking</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <CircleCheck size={15} className="text-green-500" />
            <span>Free Cancellation</span>
          </div>
        </div>
      </div>

      {showConfirmation && (
        <div
          className="fixed inset-0 z-50 flex animate-fade-in items-center justify-center bg-black/70 px-4"
          onClick={() => setShowConfirmation(false)}
        >
          <div
            className="w-full max-w-sm animate-scale-in rounded-2xl border border-white/10 bg-[#220e00] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-semibold text-white">
              Confirm Booking
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              Are you sure you want to confirm this tour booking?
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmation(false)}
                className="flex-1 rounded-xl border border-white/10 py-3 text-sm font-medium text-gray-300 transition hover:bg-white/5"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 rounded-xl bg-main py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TourBookingCard;
