import React, {useId} from 'react'

function Select({
    options,
    label,
    className ,
    ...props
}, ref) {
    const id = useId()
  return (
    <div className='w-full'>
        {label && <label htmlFor={id} className='inline-block mb-1 pl-1'>{label}</label>}
        <select
        {...props}
        ref={ref}
        id={id}
        className={`w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
          >
            {
                options?.map((option)=>(
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))
            }

          </select>

    </div>
  )
}

export default React.forwardRef(Select)
