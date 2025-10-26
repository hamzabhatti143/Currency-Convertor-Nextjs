"use client"
import React, { useEffect, useState } from 'react'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const UseCurrencyInfo = (currency: any) => {
    const [data, setData] = useState<Record<string, number>>({})
      useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then((res) => res.json())
      .then((res) => setData(res[currency]));
      console.log(data)
  }, [currency]);
    console.log(data);
    return data
}


export default UseCurrencyInfo
