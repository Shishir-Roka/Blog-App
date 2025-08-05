import React, { useId } from 'react'

function Select({
  options,
  lable,
  className,
  ...props

}, ref) {
  const id = useId();
  return (
    <div className='w-full'>
      {lable && <label htmlFor={id} className='text-sm font-medium text-gray-700'>{lable}</label>}
      <select {...props} ref={ref} id={id} className={`mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm `}>
        {options ? options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}

          </option>
        )) : null}
      </select>
    </div>
  )
}

export default React.forwardRef(Select)
