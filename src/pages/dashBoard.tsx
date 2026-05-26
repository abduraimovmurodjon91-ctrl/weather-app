import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Title from "../ui/title";
import Country from "../ui/country";
import type { ForecastWeather } from "../data/data";
import { useQueries, } from "@tanstack/react-query";
import { useState } from "react";


const CITIES = [
  { city: "London", country: "UK" },
  { city: "Tokyo", country: "Japan" },
  { city: "Paris", country: "France" },
  { city: "Dubai", country: "UAE" },
  { city: "Berlin", country: "Germany" },
  { city: "Moscow", country: "Russia" },
  { city: "Beijing", country: "China" },
  { city: "Sydney", country: "Australia" },
  { city: "NewYork", country: "US" },
  { city: "Istanbul", country: "Turkey" },
];

const API_KEY = import.meta.env.VITE_API_KEY
interface Props {
  forecast: ForecastWeather | undefined
}

const getRandomCities = () => {
  return [...CITIES].sort(() => Math.random() - 0.5).slice(0, 4)
}

const Dashboard = ({ forecast }: Props) => {
  const [randomCities] = useState(() => getRandomCities())

  const cityQueries = useQueries({
    queries: randomCities.map((c) => ({
      queryKey: ["city", c.city],
      queryFn: async () => {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${c.city}&appid=${API_KEY}&units=metric`
        );
        return res.json();
      },
    })),
  });

  const rainData = forecast?.list?.slice(0, 6).map((item: any) => ({
    time: new Date(item.dt * 1000).toLocaleTimeString("en-US", {
      hour: "2-digit",
      hour12: true
    }),
    value: Math.round((item.pop ?? 0) * 100)
  })) ?? [];


  return (
    <section className="mt-15 absolute right-68">
      <div className="bg-[#1d1d1d] rounded-xl w-[297px] h-[250px] p-6">
        <Title title="Chance to rain" className="font-medium text-(--white)" />
        <ResponsiveContainer style={{ marginTop: "10px" }} width="100%" height={180}>
          <AreaChart data={rainData}>
            <defs>
              <linearGradient id="rainGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="time"
              tick={{ fill: "#7a99b8", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide domain={[0, 100]} />
            <Tooltip
              contentStyle={{
                background: "#1e3a52",
                border: "none",
                borderRadius: 8,
              }}
              labelStyle={{ color: "#7a99b8" }}
              itemStyle={{ color: "#BAD4EB" }}
              formatter={(v) => [`${v}%`]}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#38bdf8"
              strokeWidth={2}
              fill="url(#rainGrand)"
              dot={{ fill: "#38bdf8", r: 4 }}
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-[32px]">
        <div className="flex items-center justify-between">
          <Title title="Other Cities" className="text-(--white)" />
          <button className="text-(--white) font-normal text-[14px]">
            See All
          </button>
        </div>
        <div className="mt-[30px] flex flex-col gap-[27px]">
          {cityQueries.map((query, i) => (
            <Country
              key={randomCities[i].city}
              country={randomCities[i].country}
              weather={query?.data?.weather?.[0].description ?? "Loading..."}
              image={`https://openweathermap.org/img/wn/${query.data?.weather?.[0]?.icon}@2x.png`}
              city={randomCities[i].country}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
