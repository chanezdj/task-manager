"use client";

import {
  getSRByMonthAction,
  getSRByWeightAction,
  getSRByChannelAction,
  getSRByStatus,
} from "@/actions/dashboard";
import { useEffect, useState } from "react";

export function useDashboard() {
  const [srByMonth, setSrByMonth] = useState([]);
  const [srByWeight, setSrByWeight] = useState([]);
  const [srByChannel, setSrByChannel] = useState([]);
  const [srByStatus, setSrByStatus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const [monthRes, weightRes, channelRes, statusRes] = await Promise.all([
        getSRByMonthAction(year),
        getSRByWeightAction(year),
        getSRByChannelAction(year),
        getSRByStatus(year),
      ]);

      if (monthRes.success) setSrByMonth(monthRes.data);

      if (weightRes.success) setSrByWeight(weightRes.data);
      if (channelRes.success) setSrByChannel(channelRes.data);
      if (statusRes.success) setSrByStatus(statusRes.data);

      setLoading(false);
      console.log("mnth", statusRes.data);
    }

    fetchData();
  }, [year]);

  return {
    srByMonth,
    srByWeight,
    srByChannel,
    srByStatus,
    loading,
    year,
    setYear,
  };
}
