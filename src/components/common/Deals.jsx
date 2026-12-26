import React from 'react'

const Deals = ({ isOpen, onClick }) => {
  return (
    <div
      className={`bg-gray-800 overflow-hidden transition-[max-height] duration-300 ease-in-out ${
        isOpen ? "max-h-40" : "max-h-0"
      }`}
      onClick={onClick}
    >
      <ul className="flex flex-col items-center gap-1 text-amber-200 py-2">

      <li>5% off on Grocery.</li>
      <li>10% off on books</li>
      <li>Shop new Arrivals</li>
      </ul>
    </div>
  )
}

export default Deals
