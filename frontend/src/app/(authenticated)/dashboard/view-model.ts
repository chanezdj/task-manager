"use client";

import {
  getSRByMonthAction,
  getSRByWeightAction,
  getSRByChannelAction,
} from "@/actions/dashboard";
import { useEffect, useState } from "react";

export function useDashboard() {
  const [srByMonth, setSrByMonth] = useState([]);
  const [srByWeight, setSrByWeight] = useState([]);
  const [srByChannel, setSrByChannel] = useState([]);
  const [loading, setLoading] = useState(true);
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const [monthRes, weightRes, channelRes] = await Promise.all([
        getSRByMonthAction(year),
        getSRByWeightAction(year),
        getSRByChannelAction(year),
      ]);

      if (monthRes.success) setSrByMonth(monthRes.data);

      if (weightRes.success) setSrByWeight(weightRes.data);
      if (channelRes.success) setSrByChannel(channelRes.data);

      setLoading(false);
      console.log("mnth", monthRes.data);
    }

    fetchData();
  }, [year]);

  return {
    srByMonth,
    srByWeight,
    srByChannel,
    loading,
    year,
    setYear,
  };
}
